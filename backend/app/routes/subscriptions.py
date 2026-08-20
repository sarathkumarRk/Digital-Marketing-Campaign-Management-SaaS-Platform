from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Request
)

from sqlalchemy.orm import Session

from datetime import datetime

import stripe

from app.database import get_db
from app.config import settings

from app.models.organization import Organization
from app.models.subscription import Subscription
from app.models.user import User

from app.schemas.subscription import SubscriptionCreate

from app.depen import (
    super_admin_required
)

from app.services.stripe_service import (
    create_customer,
    create_checkout_session,
    cancel_subscription,
    verify_webhook
)

from app.services.email_service import (
    send_payment_confirmation,
    send_subscription_cancellation,
    send_subscription_expiry
)


router = APIRouter(
    prefix="/subscriptions",
    tags=["Subscriptions"]
)


# Stripe Configuration
stripe.api_key = settings.STRIPE_SECRET_KEY


# ==========================================================
# Organization Admin - Create Subscription Checkout
# ==========================================================

@router.post("/checkout")
def create_subscription_checkout(
    data: SubscriptionCreate,
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    organization = db.query(
        Organization
    ).filter(
        Organization.id == user.organization_id
    ).first()

    if not organization:
        raise HTTPException(
            status_code=404,
            detail="Organization not found"
        )

    price_ids = {
        "Starter": settings.STRIPE_STARTER_PRICE_ID,
        "Professional": settings.STRIPE_PROFESSIONAL_PRICE_ID,
        "Enterprise": settings.STRIPE_ENTERPRISE_PRICE_ID
    }

    price_id = price_ids.get(data.plan)

    if not price_id:
        raise HTTPException(
            status_code=400,
            detail="Invalid subscription plan"
        )

    # Starter is the default/free plan.
    # Stripe checkout is not required for Starter.
    if data.plan == "Starter":
        organization.subscription_plan = "Starter"

        db.commit()
        db.refresh(organization)

        return {
            "message": "Starter plan activated successfully",
            "plan": "Starter"
        }

    # Create Stripe Customer if not exists
    if not organization.stripe_customer_id:

        customer = create_customer(
            user.email,
            organization.name
        )

        organization.stripe_customer_id = customer.id

        db.commit()

    # Create Stripe Checkout Session
    session = create_checkout_session(
        organization.stripe_customer_id,
        price_id,
        settings.STRIPE_SUCCESS_URL,
        settings.STRIPE_CANCEL_URL
    )

    return {
        "checkout_url": session.url
    }


# ==========================================================
# Organization Admin - Get Current Subscription
# ==========================================================

@router.get("/")
def get_subscription(
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    subscription = db.query(
        Subscription
    ).filter(
        Subscription.organization_id
        == user.organization_id
    ).first()

    if not subscription:
        return {
            "organization_id": user.organization_id,
            "plan": "Starter",
            "status": "active"
        }

    return subscription


# ==========================================================
# Super Admin - View All Subscriptions
# ==========================================================

@router.get("/all")
def get_all_subscriptions(
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    return db.query(
        Subscription
    ).all()

# ==========================================================
# Cancel Subscription
# ==========================================================

@router.delete("/{subscription_id}")
def cancel_plan(
    subscription_id: int,
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    subscription = db.query(
        Subscription
    ).filter(
        Subscription.id == subscription_id,
        Subscription.organization_id
        == user.organization_id
    ).first()

    if not subscription:
        raise HTTPException(
            status_code=404,
            detail="Subscription not found"
        )

    result = cancel_subscription(
        subscription.stripe_subscription_id
    )

    subscription.status = "cancelled"

    # Return organization to Starter
    organization = db.query(
        Organization
    ).filter(
        Organization.id == user.organization_id
    ).first()

    if organization:
        organization.subscription_plan = "Starter"

    db.commit()

    send_subscription_cancellation(
        user.email
    )

    return {
        "message": "Subscription cancelled successfully",
        "data": result
    }


# ==========================================================
# Stripe Webhook
# ==========================================================

@router.post("/webhook")
async def stripe_webhook(
    request: Request,
    db: Session = Depends(get_db)
):
    payload = await request.body()

    signature = request.headers.get(
        "stripe-signature"
    )

    if not signature:
        raise HTTPException(
            status_code=400,
            detail="Stripe signature missing"
        )

    # ------------------------------------------------------
    # Verify Stripe Webhook
    # ------------------------------------------------------

    try:
        event = verify_webhook(
            payload,
            signature
        )

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Invalid Stripe webhook"
        )

    event_type = event["type"]


    # ======================================================
    # Checkout Completed
    # ======================================================

    if event_type == "checkout.session.completed":

        session = event["data"]["object"]

        customer_id = session.get(
            "customer"
        )

        stripe_subscription_id = session.get(
            "subscription"
        )

        if not customer_id:
            return {
                "received": True
            }

        if not stripe_subscription_id:
            return {
                "received": True
            }

        # --------------------------------------------------
        # Find Organization
        # --------------------------------------------------

        organization = db.query(
            Organization
        ).filter(
            Organization.stripe_customer_id
            == customer_id
        ).first()

        if not organization:
            return {
                "received": True
            }

        # --------------------------------------------------
        # Get Stripe Subscription
        # --------------------------------------------------

        stripe_subscription = (
            stripe.Subscription.retrieve(
                stripe_subscription_id
            )
        )

        # --------------------------------------------------
        # FIX:
        # Use dictionary access instead of
        # stripe_subscription.items.data
        # --------------------------------------------------

        stripe_items = stripe_subscription[
            "items"
        ]

        item_data = stripe_items.get(
            "data",
            []
        )

        if not item_data:
            raise HTTPException(
                status_code=400,
                detail="Stripe subscription has no items"
            )

        price = item_data[0].get(
            "price"
        )

        if not price:
            raise HTTPException(
                status_code=400,
                detail="Stripe subscription price not found"
            )

        price_id = price.get(
            "id"
        )

        # --------------------------------------------------
        # Convert Stripe Price ID → Application Plan
        # --------------------------------------------------

        price_to_plan = {
            settings.STRIPE_STARTER_PRICE_ID:
                "Starter",

            settings.STRIPE_PROFESSIONAL_PRICE_ID:
                "Professional",

            settings.STRIPE_ENTERPRISE_PRICE_ID:
                "Enterprise"
        }

        plan = price_to_plan.get(
            price_id
        )

        if not plan:
            raise HTTPException(
                status_code=400,
                detail="Unknown Stripe price"
            )

        # --------------------------------------------------
        # Update Organization Plan
        # --------------------------------------------------

        organization.subscription_plan = plan

        # --------------------------------------------------
        # Current Period End
        # --------------------------------------------------

        current_period_end = (
            stripe_subscription.get(
                "current_period_end"
            )
        )

        period_end = None

        if current_period_end:
            period_end = datetime.fromtimestamp(
                current_period_end
            )

        # --------------------------------------------------
        # Check Existing Subscription
        # --------------------------------------------------

        existing_subscription = db.query(
            Subscription
        ).filter(
            Subscription.stripe_subscription_id
            == stripe_subscription_id
        ).first()

        if not existing_subscription:

            subscription = Subscription(
                organization_id=organization.id,
                stripe_subscription_id=
                    stripe_subscription_id,
                plan=plan,
                status="active",
                current_period_end=period_end
            )

            db.add(subscription)

        else:

            existing_subscription.plan = plan
            existing_subscription.status = "active"
            existing_subscription.current_period_end = (
                period_end
            )

        db.commit()

        # --------------------------------------------------
        # Payment Confirmation Email
        # --------------------------------------------------

        user = db.query(
            User
        ).filter(
            User.organization_id
            == organization.id
        ).first()

        if user:
            send_payment_confirmation(
                user.email,
                plan
            )


    # ======================================================
    # Subscription Updated
    # ======================================================

    elif event_type == "customer.subscription.updated":

        stripe_data = event[
            "data"
        ]["object"]

        stripe_subscription_id = stripe_data[
            "id"
        ]

        subscription = db.query(
            Subscription
        ).filter(
            Subscription.stripe_subscription_id
            == stripe_subscription_id
        ).first()

        if subscription:

            # ------------------------------------------------
            # Update Stripe Status
            # ------------------------------------------------

            subscription.status = stripe_data.get(
                "status",
                subscription.status
            )

            # ------------------------------------------------
            # Update Current Period End
            # ------------------------------------------------

            current_period_end = stripe_data.get(
                "current_period_end"
            )

            if current_period_end:

                subscription.current_period_end = (
                    datetime.fromtimestamp(
                        current_period_end
                    )
                )

            # ------------------------------------------------
            # Get Stripe Items
            # ------------------------------------------------

            items = stripe_data.get(
                "items",
                {}
            )

            item_data = items.get(
                "data",
                []
            )

            if item_data:

                price = item_data[0].get(
                    "price",
                    {}
                )

                price_id = price.get(
                    "id"
                )

                # --------------------------------------------
                # Stripe Price → Application Plan
                # --------------------------------------------

                price_to_plan = {
                    settings.STRIPE_STARTER_PRICE_ID:
                        "Starter",

                    settings.STRIPE_PROFESSIONAL_PRICE_ID:
                        "Professional",

                    settings.STRIPE_ENTERPRISE_PRICE_ID:
                        "Enterprise"
                }

                plan = price_to_plan.get(
                    price_id
                )

                if plan:

                    subscription.plan = plan

                    organization = db.query(
                        Organization
                    ).filter(
                        Organization.id
                        == subscription.organization_id
                    ).first()

                    if organization:

                        organization.subscription_plan = (
                            plan
                        )

            db.commit()

            # ------------------------------------------------
            # Subscription Expiry / Payment Issue
            # ------------------------------------------------

            if subscription.status in [
                "unpaid",
                "past_due"
            ]:

                user = db.query(
                    User
                ).filter(
                    User.organization_id
                    == subscription.organization_id
                ).first()

                if user:

                    send_subscription_expiry(
                        user.email
                    )


    # ======================================================
    # Subscription Cancelled / Expired
    # ======================================================

    elif event_type == "customer.subscription.deleted":

        stripe_subscription_id = event[
            "data"
        ]["object"]["id"]

        subscription = db.query(
            Subscription
        ).filter(
            Subscription.stripe_subscription_id
            == stripe_subscription_id
        ).first()

        if subscription:

            subscription.status = "cancelled"

            # ------------------------------------------------
            # Return Organization to Starter
            # ------------------------------------------------

            organization = db.query(
                Organization
            ).filter(
                Organization.id
                == subscription.organization_id
            ).first()

            if organization:

                organization.subscription_plan = (
                    "Starter"
                )

            db.commit()

            # ------------------------------------------------
            # Cancellation Email
            # ------------------------------------------------

            user = db.query(
                User
            ).filter(
                User.organization_id
                == subscription.organization_id
            ).first()

            if user:

                send_subscription_cancellation(
                    user.email
                )


    # ======================================================
    # Return Success
    # ======================================================

    return {
        "received": True
    }
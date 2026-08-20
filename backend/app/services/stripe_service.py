import stripe

from app.config import settings


stripe.api_key = settings.STRIPE_SECRET_KEY


# Create Stripe Customer
def create_customer(email, name):
    customer = stripe.Customer.create(
        email=email,
        name=name
    )

    return customer


# Create Subscription Checkout
def create_checkout_session(
    customer_id,
    price_id,
    success_url,
    cancel_url
):
    session = stripe.checkout.Session.create(
        customer=customer_id,
        mode="subscription",
        line_items=[
            {
                "price": price_id,
                "quantity": 1
            }
        ],
        success_url=success_url,
        cancel_url=cancel_url
    )

    return session


# Get Subscription
def get_subscription(subscription_id):

    subscription = stripe.Subscription.retrieve(
        subscription_id
    )

    return subscription


# Upgrade / Downgrade Subscription
def change_subscription(
    subscription_id,
    subscription_item_id,
    new_price_id
):

    subscription = stripe.Subscription.modify(
        subscription_id,
        items=[
            {
                "id": subscription_item_id,
                "price": new_price_id
            }
        ]
    )

    return subscription


# Cancel Subscription
def cancel_subscription(subscription_id):

    subscription = stripe.Subscription.cancel(
        subscription_id
    )

    return subscription


# Get Payment Status
def get_payment_status(payment_intent_id):

    payment = stripe.PaymentIntent.retrieve(
        payment_intent_id
    )

    return payment.status


# Verify Stripe Webhook
def verify_webhook(payload, signature):

    event = stripe.Webhook.construct_event(
        payload,
        signature,
        settings.STRIPE_WEBHOOK_SECRET
    )

    return event
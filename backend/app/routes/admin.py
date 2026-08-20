from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.organization import Organization
from app.models.user import User
from app.models.subscription import Subscription
from app.depen import super_admin_required


router = APIRouter(
    prefix="/admin",
    tags=["Super Admin"]
)


# Manage Organizations
@router.get("/organizations")
def get_organizations(
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    return db.query(Organization).all()


# Monitor Subscriptions
@router.get("/subscriptions")
def get_subscriptions(
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    return db.query(Subscription).all()


# Platform-wide Analytics
@router.get("/analytics")
def platform_analytics(
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    total_organizations = db.query(
        Organization
    ).count()

    total_users = db.query(
        User
    ).count()

    total_subscriptions = db.query(
        Subscription
    ).count()

    return {
        "total_organizations": total_organizations,
        "total_users": total_users,
        "total_subscriptions": total_subscriptions
    }
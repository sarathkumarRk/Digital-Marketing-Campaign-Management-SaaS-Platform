from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.campaign import Campaign
from app.models.client import Client
from app.models.campaign_metric import CampaignMetric
from app.depen import get_current_user


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get("/")
def get_campaign_analytics(
    campaign_id: int | None = None,
    client_id: int | None = None,
    platform: str | None = None,
    start_date: str | None = None,
    end_date: str | None = None,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(CampaignMetric).join(
        Campaign,
        Campaign.id == CampaignMetric.campaign_id
    ).filter(
        Campaign.organization_id == user.organization_id
    )

    # Client can see only assigned campaigns
    if user.role == "client":

        client = db.query(Client).filter(
            Client.email == user.email,
            Client.organization_id == user.organization_id
        ).first()

        if not client:
            return {
                "message": "No client found"
            }

        query = query.filter(
            Campaign.client_id == client.id
        )

    # Campaign Filter
    if campaign_id:
        query = query.filter(
            CampaignMetric.campaign_id == campaign_id
        )

    # Client Filter
    if client_id:

        query = query.filter(
            Campaign.client_id == client_id
        )

    # Platform Filter
    if platform:

        query = query.filter(
            CampaignMetric.platform == platform
        )

    # Date Range Filter
    if start_date:

        query = query.filter(
            CampaignMetric.recorded_at >= start_date
        )

    if end_date:

        query = query.filter(
            CampaignMetric.recorded_at <= end_date
        )

    metrics = query.all()

    impressions = sum(
        metric.impressions or 0
        for metric in metrics
    )

    clicks = sum(
        metric.clicks or 0
        for metric in metrics
    )

    likes = sum(
        metric.likes or 0
        for metric in metrics
    )

    shares = sum(
        metric.shares or 0
        for metric in metrics
    )

    conversions = sum(
        metric.conversions or 0
        for metric in metrics
    )

    engagement_rate = 0

    if impressions > 0:

        engagement_rate = (
            (
                likes
                + shares
                + clicks
            )
            / impressions
        ) * 100

    return {
        "impressions": impressions,
        "clicks": clicks,
        "likes": likes,
        "shares": shares,
        "conversions": conversions,
        "engagement_rate": round(
            engagement_rate,
            2
        )
    }


# Super Admin - Platform-wide Analytics
@router.get("/platform")
def get_platform_analytics(
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role != "super_admin":
        return {
            "message": "Super Admin only"
        }

    metrics = db.query(
        CampaignMetric
    ).all()

    total_campaigns = db.query(
        Campaign
    ).count()

    total_clients = db.query(
        Client
    ).count()

    impressions = sum(
        metric.impressions or 0
        for metric in metrics
    )

    clicks = sum(
        metric.clicks or 0
        for metric in metrics
    )

    likes = sum(
        metric.likes or 0
        for metric in metrics
    )

    shares = sum(
        metric.shares or 0
        for metric in metrics
    )

    conversions = sum(
        metric.conversions or 0
        for metric in metrics
    )

    engagement_rate = 0

    if impressions > 0:

        engagement_rate = (
            (
                likes
                + shares
                + clicks
            )
            / impressions
        ) * 100

    return {
        "total_campaigns": total_campaigns,
        "total_clients": total_clients,
        "impressions": impressions,
        "clicks": clicks,
        "likes": likes,
        "shares": shares,
        "conversions": conversions,
        "engagement_rate": round(
            engagement_rate,
            2
        )
    }


# Organization Analytics
@router.get("/organization")
def get_organization_analytics(
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role not in [
        "organization_admin",
        "marketing_manager"
    ]:
        return {
            "message": "Access denied"
        }

    campaigns = db.query(
        Campaign
    ).filter(
        Campaign.organization_id
        == user.organization_id
    ).all()

    clients = db.query(
        Client
    ).filter(
        Client.organization_id
        == user.organization_id
    ).all()

    metrics = db.query(
        CampaignMetric
    ).join(
        Campaign,
        Campaign.id == CampaignMetric.campaign_id
    ).filter(
        Campaign.organization_id
        == user.organization_id
    ).all()

    active_campaigns = sum(
        1
        for campaign in campaigns
        if campaign.status == "Active"
    )

    impressions = sum(
        metric.impressions or 0
        for metric in metrics
    )

    clicks = sum(
        metric.clicks or 0
        for metric in metrics
    )

    likes = sum(
        metric.likes or 0
        for metric in metrics
    )

    shares = sum(
        metric.shares or 0
        for metric in metrics
    )

    conversions = sum(
        metric.conversions or 0
        for metric in metrics
    )

    engagement_rate = 0

    if impressions > 0:

        engagement_rate = (
            (
                likes
                + shares
                + clicks
            )
            / impressions
        ) * 100

    return {
        "active_campaigns": active_campaigns,
        "total_campaigns": len(campaigns),
        "total_clients": len(clients),
        "impressions": impressions,
        "clicks": clicks,
        "likes": likes,
        "shares": shares,
        "conversions": conversions,
        "engagement_rate": round(
            engagement_rate,
            2
        )
    }
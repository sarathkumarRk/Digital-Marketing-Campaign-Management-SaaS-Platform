from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime

from app.database import get_db
from app.models.campaign import Campaign
from app.models.client import Client
from app.models.social_post import SocialPost
from app.models.campaign_metric import CampaignMetric
from app.depen import organization_admin_required


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/")
def organization_dashboard(
    user=Depends(organization_admin_required),
    db: Session = Depends(get_db)
):
    # Active Campaigns
    active_campaigns = db.query(
        Campaign
    ).filter(
        Campaign.organization_id == user.organization_id,
        Campaign.status == "Active"
    ).count()

    # Total Clients
    total_clients = db.query(
        Client
    ).filter(
        Client.organization_id == user.organization_id
    ).count()

    # Scheduled Posts
    scheduled_posts = db.query(
        SocialPost
    ).join(
        Campaign,
        Campaign.id == SocialPost.campaign_id
    ).filter(
        Campaign.organization_id == user.organization_id,
        SocialPost.status == "Scheduled"
    ).count()

    # Current Month
    current_month = datetime.utcnow().month
    current_year = datetime.utcnow().year

    # Monthly Spend
    monthly_spend = db.query(
        func.sum(Campaign.budget)
    ).filter(
        Campaign.organization_id == user.organization_id,
        func.extract(
            "month",
            Campaign.start_date
        ) == current_month,
        func.extract(
            "year",
            Campaign.start_date
        ) == current_year
    ).scalar()

    # Campaign Performance
    metrics = db.query(
        CampaignMetric
    ).join(
        Campaign,
        Campaign.id == CampaignMetric.campaign_id
    ).filter(
        Campaign.organization_id == user.organization_id
    ).all()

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
        "active_campaigns": active_campaigns or 0,
        "total_clients": total_clients or 0,
        "scheduled_posts": scheduled_posts or 0,
        "monthly_spend": monthly_spend or 0,

        "campaign_performance": {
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
    }
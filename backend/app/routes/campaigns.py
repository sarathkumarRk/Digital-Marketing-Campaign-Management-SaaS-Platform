from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File
)
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.campaign import Campaign
from app.models.client import Client
from app.models.organization import Organization
from app.schemas.campaign import (
    CampaignCreate,
    CampaignResponse
)
from app.depen import (
    marketing_manager_required,
    get_current_user
)
from app.services.email_service import (
    send_campaign_creation,
)
from app.services.cloudinary_service import (
    upload_marketing_creative
)


router = APIRouter(
    prefix="/campaigns",
    tags=["Campaigns"]
)


# Create Campaign
@router.post(
    "/",
    response_model=CampaignResponse
)
def create_campaign(
    data: CampaignCreate,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role not in [
        "marketing_manager"
    ]:
        raise HTTPException(
            status_code=403,
            detail="Marketing Manager can create campaigns"
        )

    organization = db.query(Organization).filter(
        Organization.id == user.organization_id
    ).first()

    if not organization:
        raise HTTPException(
            status_code=404,
            detail="Organization not found"
        )

    # Check Active Campaign Limit
    active_campaigns = db.query(Campaign).filter(
        Campaign.organization_id == user.organization_id,
        Campaign.status.in_([
            "Active",
            "Pending Approval"
        ])
    ).count()

    if (
        organization.subscription_plan == "Starter"
        and active_campaigns >= 5
    ):
        raise HTTPException(
            status_code=403,
            detail="Starter plan allows only 5 active campaigns"
        )

    # Check Client
    client = db.query(Client).filter(
        Client.id == data.client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    campaign = Campaign(
        organization_id=user.organization_id,
        client_id=data.client_id,
        name=data.name,
        description=data.description,
        budget=data.budget,
        start_date=data.start_date,
        end_date=data.end_date,
        status="Draft"
    )

    db.add(campaign)
    db.commit()
    db.refresh(campaign)

    # Campaign Creation Email
    send_campaign_creation(
        client.email,
        campaign.name
    )

    return campaign


# View Organization Campaigns
@router.get("/")
def get_campaigns(
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Campaign).filter(
        Campaign.organization_id == user.organization_id
    )

    # Client can only see assigned campaigns
    if user.role == "client":

        client = db.query(Client).filter(
            Client.email == user.email,
            Client.organization_id == user.organization_id
        ).first()

        if not client:
            return []

        query = query.filter(
            Campaign.client_id == client.id
        )

    return query.all()

# Upload Marketing Creative
@router.post("/{campaign_id}/creative")
def upload_campaign_creative(
    campaign_id: int,
    file: UploadFile = File(...),
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):
    campaign = db.query(Campaign).filter(
        Campaign.id == campaign_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not campaign:
        raise HTTPException(
            status_code=404,
            detail="Campaign not found"
        )

    result = upload_marketing_creative(
        file.file
    )

    return {
        "message": "Marketing creative uploaded successfully",
        "campaign_id": campaign.id,
        "creative_url": result
    }


# Update Campaign
@router.put("/{campaign_id}")
def update_campaign(
    campaign_id: int,
    data: CampaignCreate,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role not in [
        "organization_admin",
        "marketing_manager"
    ]:
        raise HTTPException(
            status_code=403,
            detail="Only Organization Admin or Marketing Manager can update campaigns"
        )

    campaign = db.query(Campaign).filter(
        Campaign.id == campaign_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not campaign:
        raise HTTPException(
            status_code=404,
            detail="Campaign not found"
        )

    client = db.query(Client).filter(
        Client.id == data.client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    campaign.client_id = data.client_id
    campaign.name = data.name
    campaign.description = data.description
    campaign.budget = data.budget
    campaign.start_date = data.start_date
    campaign.end_date = data.end_date

    db.commit()
    db.refresh(campaign)

    return campaign
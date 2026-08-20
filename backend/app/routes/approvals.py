from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime

from app.database import get_db
from app.models.campaign import Campaign
from app.models.client import Client
from app.models.organization import Organization
from app.models.campaign_approval import CampaignApproval
from app.depen import (
    marketing_manager_required,
    client_required
)
from app.services.email_service import (
    send_campaign_approval_request,
    send_campaign_approved,
    send_campaign_rejected
)


router = APIRouter(
    prefix="/approvals",
    tags=["Campaign Approvals"]
)


# Send Campaign for Client Approval
@router.post("/{campaign_id}")
def send_for_approval(
    campaign_id: int,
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

    client = db.query(Client).filter(
        Client.id == campaign.client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    existing_approval = db.query(
        CampaignApproval
    ).filter(
        CampaignApproval.campaign_id == campaign.id,
        CampaignApproval.status == "Pending"
    ).first()

    if existing_approval:
        raise HTTPException(
            status_code=400,
            detail="Campaign is already pending approval"
        )

    approval = CampaignApproval(
        campaign_id=campaign.id,
        client_id=client.id,
        status="Pending"
    )

    campaign.status = "Pending Approval"

    db.add(approval)
    db.commit()
    db.refresh(approval)

    # Approval Request Email
    send_campaign_approval_request(
        client.email,
        campaign.name
    )

    return approval


# Client - View Assigned Pending Approvals
@router.get("/")
def get_client_approvals(
    user=Depends(client_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.email == user.email,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    return db.query(
        CampaignApproval
    ).filter(
        CampaignApproval.client_id == client.id
    ).all()


# Client - View Single Approval
@router.get("/{approval_id}")
def get_approval(
    approval_id: int,
    user=Depends(client_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.email == user.email,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    approval = db.query(
        CampaignApproval
    ).filter(
        CampaignApproval.id == approval_id,
        CampaignApproval.client_id == client.id
    ).first()

    if not approval:
        raise HTTPException(
            status_code=404,
            detail="Approval not found"
        )

    return approval


# Approve Campaign
@router.put("/{approval_id}/approve")
def approve_campaign(
    approval_id: int,
    user=Depends(client_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.email == user.email,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    approval = db.query(
        CampaignApproval
    ).filter(
        CampaignApproval.id == approval_id,
        CampaignApproval.client_id == client.id
    ).first()

    if not approval:
        raise HTTPException(
            status_code=404,
            detail="Approval not found"
        )

    if approval.status != "Pending":
        raise HTTPException(
            status_code=400,
            detail="Approval has already been reviewed"
        )

    campaign = db.query(Campaign).filter(
        Campaign.id == approval.campaign_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not campaign:
        raise HTTPException(
            status_code=404,
            detail="Campaign not found"
        )

    # --------------------------------------------------
    # Subscription Campaign Limit
    # --------------------------------------------------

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

    active_campaigns = db.query(
        Campaign
    ).filter(
        Campaign.organization_id == user.organization_id,
        Campaign.status == "Active"
    ).count()

    if (
        organization.subscription_plan == "Starter"
        and active_campaigns >= 5
    ):
        raise HTTPException(
            status_code=403,
            detail="Starter plan allows only 5 active campaigns"
        )

    # --------------------------------------------------
    # Approve Campaign
    # --------------------------------------------------

    approval.status = "Approved"
    approval.reviewed_at = datetime.utcnow()

    campaign.status = "Active"

    db.commit()

    send_campaign_approved(
        client.email,
        campaign.name
    )

    return {
        "message": "Campaign approved successfully"
    }


# Reject Campaign
@router.put("/{approval_id}/reject")
def reject_campaign(
    approval_id: int,
    comments: str,
    user=Depends(client_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.email == user.email,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    if not comments:
        raise HTTPException(
            status_code=400,
            detail="Comments are required"
        )

    approval = db.query(
        CampaignApproval
    ).filter(
        CampaignApproval.id == approval_id,
        CampaignApproval.client_id == client.id
    ).first()

    if not approval:
        raise HTTPException(
            status_code=404,
            detail="Approval not found"
        )

    if approval.status != "Pending":
        raise HTTPException(
            status_code=400,
            detail="Approval has already been reviewed"
        )

    campaign = db.query(Campaign).filter(
        Campaign.id == approval.campaign_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not campaign:
        raise HTTPException(
            status_code=404,
            detail="Campaign not found"
        )

    approval.status = "Rejected"
    approval.comments = comments
    approval.reviewed_at = datetime.utcnow()

    campaign.status = "Draft"

    db.commit()

    send_campaign_rejected(
        client.email,
        campaign.name,
        comments
    )

    return {
        "message": "Campaign rejected successfully",
        "comments": comments
    }
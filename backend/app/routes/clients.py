from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File
)
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.client import Client
from app.models.campaign import Campaign
from app.models.organization import Organization
from app.schemas.client import (
    ClientCreate,
    ClientResponse
)
from app.depen import organization_admin_required
from app.services.email_service import send_client_invitation
from app.services.cloudinary_service import (
    upload_client_brand_asset,
    upload_document
)


router = APIRouter(
    prefix="/clients",
    tags=["Clients"]
)


# Create Client
@router.post("/", response_model=ClientResponse)
def create_client(
    data: ClientCreate,
    user=Depends(organization_admin_required),
    db: Session = Depends(get_db)
):
    organization = db.query(Organization).filter(
        Organization.id == user.organization_id
    ).first()

    if not organization:
        raise HTTPException(
            status_code=404,
            detail="Organization not found"
        )

    client_count = db.query(Client).filter(
        Client.organization_id == user.organization_id
    ).count()

    if (
        organization.subscription_plan == "Starter"
        and client_count >= 3
    ):
        raise HTTPException(
            status_code=403,
            detail="Starter plan allows only 3 clients"
        )

    if (
        organization.subscription_plan == "Professional"
        and client_count >= 20
    ):
        raise HTTPException(
            status_code=403,
            detail="Professional plan allows only 20 clients"
        )

    client = Client(
        organization_id=user.organization_id,
        company_name=data.company_name,
        contact_name=data.contact_name,
        email=data.email,
        phone=data.phone
    )

    db.add(client)
    db.commit()
    db.refresh(client)

    return client


# Edit Client
@router.put(
    "/{client_id}",
    response_model=ClientResponse
)
def update_client(
    client_id: int,
    data: ClientCreate,
    user=Depends(organization_admin_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.id == client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    client.company_name = data.company_name
    client.contact_name = data.contact_name
    client.email = data.email
    client.phone = data.phone

    db.commit()
    db.refresh(client)

    return client


# Invite Client
@router.post("/{client_id}/invite")
def invite_client(
    client_id: int,
    user=Depends(organization_admin_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.id == client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    organization = db.query(Organization).filter(
        Organization.id == user.organization_id
    ).first()

    send_client_invitation(
        client.email,
        organization.name
    )

    return {
        "message": "Client invitation sent successfully"
    }


# Upload Client Brand Asset
@router.post("/{client_id}/brand-asset")
def upload_brand_asset(
    client_id: int,
    file: UploadFile = File(...),
    user=Depends(organization_admin_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.id == client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    result = upload_client_brand_asset(
        file.file
    )

    return {
        "message": "Client brand asset uploaded successfully",
        "client_id": client.id,
        "asset_url": result
    }


# Upload Client Document
@router.post("/{client_id}/document")
def upload_client_document(
    client_id: int,
    file: UploadFile = File(...),
    user=Depends(organization_admin_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.id == client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    result = upload_document(
        file.file
    )

    return {
        "message": "Client document uploaded successfully",
        "client_id": client.id,
        "document_url": result
    }


# Assign Campaign
@router.post("/{client_id}/campaigns/{campaign_id}")
def assign_campaign(
    client_id: int,
    campaign_id: int,
    user=Depends(organization_admin_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.id == client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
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

    campaign.client_id = client.id

    db.commit()

    return {
        "message": "Campaign assigned successfully"
    }


# Client Campaign History
@router.get("/{client_id}/campaigns")
def get_client_campaigns(
    client_id: int,
    user=Depends(organization_admin_required),
    db: Session = Depends(get_db)
):
    client = db.query(Client).filter(
        Client.id == client_id,
        Client.organization_id == user.organization_id
    ).first()

    if not client:
        raise HTTPException(
            status_code=404,
            detail="Client not found"
        )

    return db.query(Campaign).filter(
        Campaign.client_id == client_id,
        Campaign.organization_id == user.organization_id
    ).all()
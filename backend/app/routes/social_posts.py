from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File
)

from sqlalchemy.orm import Session
from datetime import datetime

from app.database import get_db

from app.models.social_post import SocialPost
from app.models.social_account import SocialAccount
from app.models.campaign import Campaign
from app.models.campaign_approval import CampaignApproval
from app.models.client import Client

from app.schemas.social_post import (
    SocialPostCreate,
    SocialPostResponse
)

from app.depen import marketing_manager_required

from app.services.cloudinary_service import (
    upload_campaign_image
)

from app.services.linkedin_post_service import (
    publish_post,
    check_publishing_status
)

from app.services.email_service import (
    send_scheduled_post_reminder,
    send_post_publishing_failure
)


router = APIRouter(
    prefix="/social-posts",
    tags=["Social Posts"]
)


# ==========================================================
# CREATE POST
# ==========================================================

@router.post(
    "/",
    response_model=SocialPostResponse
)
def create_post(
    data: SocialPostCreate,
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):

    # Check campaign
    campaign = db.query(
        Campaign
    ).filter(
        Campaign.id == data.campaign_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not campaign:
        raise HTTPException(
            status_code=404,
            detail="Campaign not found"
        )

    # Check social account
    social_account = db.query(
        SocialAccount
    ).filter(
        SocialAccount.id == data.social_account_id,
        SocialAccount.organization_id == user.organization_id
    ).first()

    if not social_account:
        raise HTTPException(
            status_code=400,
            detail="Social account is disconnected"
        )

    # Only LinkedIn currently supported
    if social_account.platform.lower() != "linkedin":
        raise HTTPException(
            status_code=400,
            detail="Only LinkedIn is currently supported"
        )

    post = SocialPost(
        campaign_id=data.campaign_id,
        social_account_id=data.social_account_id,
        content=data.content,
        media_url=data.media_url,
        scheduled_at=data.scheduled_at,
        status="Draft"
    )

    db.add(post)
    db.commit()
    db.refresh(post)

    return post


# ==========================================================
# GET ALL POSTS
# ==========================================================

@router.get(
    "/",
    response_model=list[SocialPostResponse]
)
def get_posts(
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):

    posts = db.query(
        SocialPost
    ).join(
        Campaign,
        Campaign.id == SocialPost.campaign_id
    ).filter(
        Campaign.organization_id == user.organization_id
    ).all()

    return posts


# ==========================================================
# UPLOAD POST IMAGE
# ==========================================================

@router.post(
    "/{post_id}/media",
    response_model=SocialPostResponse
)
def upload_post_image(
    post_id: int,
    file: UploadFile = File(...),
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):

    post = db.query(
        SocialPost
    ).join(
        Campaign,
        Campaign.id == SocialPost.campaign_id
    ).filter(
        SocialPost.id == post_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    result = upload_campaign_image(
        file.file
    )

    post.media_url = result

    db.commit()
    db.refresh(post)

    return post


# ==========================================================
# UPDATE POST
# ==========================================================

@router.put(
    "/{post_id}",
    response_model=SocialPostResponse
)
def update_post(
    post_id: int,
    data: SocialPostCreate,
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):

    post = db.query(
        SocialPost
    ).join(
        Campaign,
        Campaign.id == SocialPost.campaign_id
    ).filter(
        SocialPost.id == post_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    if post.status not in [
        "Draft",
        "Scheduled",
        "Failed"
    ]:
        raise HTTPException(
            status_code=400,
            detail=(
                "Only Draft, Scheduled or Failed "
                "posts can be edited"
            )
        )

    # Check social account
    social_account = db.query(
        SocialAccount
    ).filter(
        SocialAccount.id == data.social_account_id,
        SocialAccount.organization_id == user.organization_id
    ).first()

    if not social_account:
        raise HTTPException(
            status_code=400,
            detail="Social account is disconnected"
        )

    if social_account.platform.lower() != "linkedin":
        raise HTTPException(
            status_code=400,
            detail="Only LinkedIn is currently supported"
        )

    # Prevent changing campaign
    if data.campaign_id != post.campaign_id:
        raise HTTPException(
            status_code=400,
            detail="Campaign cannot be changed for an existing post"
        )

    post.social_account_id = data.social_account_id
    post.content = data.content
    post.media_url = data.media_url
    post.scheduled_at = data.scheduled_at

    # If failed post is edited, reset to Draft
    if post.status == "Failed":
        post.status = "Draft"

    db.commit()
    db.refresh(post)

    return post


# ==========================================================
# SCHEDULE POST
# ==========================================================

@router.post(
    "/{post_id}/schedule",
    response_model=SocialPostResponse
)
def schedule_post(
    post_id: int,
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):

    post = db.query(
        SocialPost
    ).join(
        Campaign,
        Campaign.id == SocialPost.campaign_id
    ).filter(
        SocialPost.id == post_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    if post.status != "Draft":
        raise HTTPException(
            status_code=400,
            detail="Only Draft posts can be scheduled"
        )

    # Check social account
    social_account = db.query(
        SocialAccount
    ).filter(
        SocialAccount.id == post.social_account_id,
        SocialAccount.organization_id == user.organization_id
    ).first()

    if not social_account:
        raise HTTPException(
            status_code=400,
            detail="Social account is disconnected"
        )

    if social_account.platform.lower() != "linkedin":
        raise HTTPException(
            status_code=400,
            detail="Only LinkedIn is currently supported"
        )

    if not post.scheduled_at:
        raise HTTPException(
            status_code=400,
            detail="Scheduled time is required"
        )

    if post.scheduled_at <= datetime.utcnow():
        raise HTTPException(
            status_code=400,
            detail="Scheduled time must be in the future"
        )

    # --------------------------------------------------
    # Client Approval Required
    # --------------------------------------------------

    approval = db.query(
        CampaignApproval
    ).filter(
        CampaignApproval.campaign_id == post.campaign_id,
        CampaignApproval.status == "Approved"
    ).first()

    if not approval:
        raise HTTPException(
            status_code=400,
            detail="Client approval is required"
        )

    # --------------------------------------------------
    # LinkedIn Scheduling
    # --------------------------------------------------
    # LinkedIn post is NOT published here.
    # Only database status is changed.
    # A scheduler/background job should later call
    # the publish endpoint at scheduled_at.
    # --------------------------------------------------

    post.status = "Scheduled"

    db.commit()
    db.refresh(post)

    # --------------------------------------------------
    # Send Scheduled Post Reminder
    # --------------------------------------------------

    campaign = db.query(
        Campaign
    ).filter(
        Campaign.id == post.campaign_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if campaign:

        client = db.query(
            Client
        ).filter(
            Client.id == campaign.client_id,
            Client.organization_id == user.organization_id
        ).first()

        if client:
            send_scheduled_post_reminder(
                client.email,
                campaign.name
            )

    return post


# ==========================================================
# PUBLISH POST TO LINKEDIN
# ==========================================================

@router.post("/{post_id}/publish")
async def publish_social_post(
    post_id: int,
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):

    post = db.query(
        SocialPost
    ).join(
        Campaign,
        Campaign.id == SocialPost.campaign_id
    ).filter(
        SocialPost.id == post_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    if post.status not in [
        "Scheduled",
        "Draft"
    ]:
        raise HTTPException(
            status_code=400,
            detail=(
                "Only Scheduled or Draft posts "
                "can be published"
            )
        )

    # --------------------------------------------------
    # Client Approval Required
    # --------------------------------------------------

    approval = db.query(
        CampaignApproval
    ).filter(
        CampaignApproval.campaign_id == post.campaign_id,
        CampaignApproval.status == "Approved"
    ).first()

    if not approval:
        raise HTTPException(
            status_code=400,
            detail="Client approval is required"
        )

    # --------------------------------------------------
    # Social Account
    # --------------------------------------------------

    social_account = db.query(
        SocialAccount
    ).filter(
        SocialAccount.id == post.social_account_id,
        SocialAccount.organization_id == user.organization_id
    ).first()

    if not social_account:
        raise HTTPException(
            status_code=400,
            detail="Social account is disconnected"
        )

    if social_account.platform.lower() != "linkedin":
        raise HTTPException(
            status_code=400,
            detail="Only LinkedIn publishing is supported"
        )

    # --------------------------------------------------
    # Account Name Must Be LinkedIn URN
    # --------------------------------------------------

    if not social_account.account_name.startswith(
        "urn:li:"
    ):
        raise HTTPException(
            status_code=400,
            detail=(
                "LinkedIn author URN is not configured. "
                "Reconnect the LinkedIn account."
            )
        )

    # --------------------------------------------------
    # Publishing Started
    # --------------------------------------------------

    post.status = "Publishing"

    db.commit()

    try:

        result = await publish_post(
            access_token=social_account.access_token,
            content=post.content,
            author_urn=social_account.account_name
        )

        post.status = "Published"
        post.published_at = datetime.utcnow()

        db.commit()
        db.refresh(post)

        return {
            "message": (
                "Post published successfully "
                "to LinkedIn"
            ),
            "status": post.status,
            "data": result,
            "post": post
        }

    except Exception as e:

        post.status = "Failed"

        db.commit()

        # Get campaign
        campaign = db.query(
            Campaign
        ).filter(
            Campaign.id == post.campaign_id,
            Campaign.organization_id == user.organization_id
        ).first()

        # Send failure notification
        if campaign:

            client = db.query(
                Client
            ).filter(
                Client.id == campaign.client_id,
                Client.organization_id == user.organization_id
            ).first()

            if client:
                send_post_publishing_failure(
                    client.email,
                    campaign.name
                )

        raise HTTPException(
            status_code=500,
            detail={
                "message": (
                    "LinkedIn publishing failed"
                ),
                "error": str(e)
            }
        )


# ==========================================================
# GET PUBLISHING STATUS
# ==========================================================

@router.get(
    "/{post_id}/status"
)
def get_publishing_status(
    post_id: int,
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):

    post = db.query(
        SocialPost
    ).join(
        Campaign,
        Campaign.id == SocialPost.campaign_id
    ).filter(
        SocialPost.id == post_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    return {
        "post_id": post.id,
        "status": post.status,
        "scheduled_at": post.scheduled_at,
        "published_at": post.published_at
    }


# ==========================================================
# CANCEL SCHEDULED POST
# ==========================================================

@router.delete("/{post_id}")
def cancel_post(
    post_id: int,
    user=Depends(marketing_manager_required),
    db: Session = Depends(get_db)
):

    post = db.query(
        SocialPost
    ).join(
        Campaign,
        Campaign.id == SocialPost.campaign_id
    ).filter(
        SocialPost.id == post_id,
        Campaign.organization_id == user.organization_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    if post.status != "Scheduled":
        raise HTTPException(
            status_code=400,
            detail="Only Scheduled posts can be cancelled"
        )

    post.status = "Draft"
    post.scheduled_at = None

    db.commit()
    db.refresh(post)

    return {
        "message": "Scheduled post cancelled",
        "post": post
    }
from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from datetime import (
    datetime,
    timedelta
)

from urllib.parse import urlencode

from app.database import get_db
from app.config import settings

from app.models.social_account import SocialAccount
from app.models.user import User

from app.depen import (
    get_current_user
)

from app.services.linkedin_service import (
    get_linkedin_access_token,
    get_linkedin_member_id
)


router = APIRouter(
    prefix="/social-accounts",
    tags=["Social Accounts"]
)


# ==========================================================
# GET CONNECTED SOCIAL ACCOUNTS
# ==========================================================

@router.get("/")
def get_social_accounts(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    accounts = db.query(
        SocialAccount
    ).filter(
        SocialAccount.organization_id
        == user.organization_id
    ).all()

    result = []

    for account in accounts:

        result.append({
            "id": account.id,
            "organization_id": account.organization_id,
            "platform": account.platform,
            "account_name": account.account_name,
            "token_expiry": account.token_expiry,
            "connected_at": account.connected_at
        })

    return result


# ==========================================================
# LINKEDIN OAUTH CONNECT
# ==========================================================

@router.get("/linkedin/connect")
def connect_linkedin(
    user: User = Depends(get_current_user)
):

    allowed_roles = [
        "organization_admin",
        "marketing_manager"
    ]

    if user.role not in allowed_roles:

        raise HTTPException(
            status_code=403,
            detail=(
                "Only Organization Admin or "
                "Marketing Manager can connect LinkedIn"
            )
        )

    state = str(user.id)

    params = {
        "response_type": "code",

        "client_id": settings.LINKEDIN_CLIENT_ID,

        "redirect_uri": settings.LINKEDIN_REDIRECT_URI,

        "scope": (
            "openid profile "
            "w_member_social"
        ),

        "state": state
    }

    authorization_url = (
        "https://www.linkedin.com/oauth/v2/authorization?"
        + urlencode(params)
    )

    return {
        "message": (
            "Open the authorization_url in your browser "
            "and complete LinkedIn authorization"
        ),

        "authorization_url": authorization_url
    }


# ==========================================================
# LINKEDIN OAUTH CALLBACK
# ==========================================================

@router.get("/linkedin/callback")
async def linkedin_callback(

    code: str | None = None,

    state: str | None = None,

    error: str | None = None,

    error_description: str | None = None,

    db: Session = Depends(get_db)

):

    # --------------------------------------------------
    # LINKEDIN AUTHORIZATION ERROR
    # --------------------------------------------------

    if error:

        raise HTTPException(
            status_code=400,
            detail={
                "message": "LinkedIn authorization failed",
                "linkedin_error": error,
                "error_description": (
                    error_description
                )
            }
        )

    # --------------------------------------------------
    # CODE VALIDATION
    # --------------------------------------------------

    if not code:

        raise HTTPException(
            status_code=400,
            detail=(
                "LinkedIn authorization code "
                "not received. Please start from "
                "/social-accounts/linkedin/connect"
            )
        )

    # --------------------------------------------------
    # STATE VALIDATION
    # --------------------------------------------------

    if not state:

        raise HTTPException(
            status_code=400,
            detail=(
                "LinkedIn OAuth state "
                "not received"
            )
        )

    # --------------------------------------------------
    # GET USER ID FROM STATE
    # --------------------------------------------------

    try:

        user_id = int(
            state
        )

    except ValueError:

        raise HTTPException(
            status_code=400,
            detail="Invalid OAuth state"
        )

    # --------------------------------------------------
    # GET USER
    # --------------------------------------------------

    user = db.query(
        User
    ).filter(
        User.id == user_id
    ).first()

    if not user:

        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # --------------------------------------------------
    # ROLE CHECK
    # --------------------------------------------------

    allowed_roles = [
        "organization_admin",
        "marketing_manager"
    ]

    if user.role not in allowed_roles:

        raise HTTPException(
            status_code=403,
            detail=(
                "Only Organization Admin or "
                "Marketing Manager can connect LinkedIn"
            )
        )

    # --------------------------------------------------
    # GET LINKEDIN ACCESS TOKEN
    # --------------------------------------------------

    try:

        token_data = (
            await get_linkedin_access_token(
                authorization_code=code
            )
        )

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=(
                "Unable to get LinkedIn access token: "
                f"{str(e)}"
            )
        )

    access_token = token_data.get(
        "access_token"
    )

    expires_in = token_data.get(
        "expires_in"
    )

    if not access_token:

        raise HTTPException(
            status_code=400,
            detail=(
                "LinkedIn access token not received"
            )
        )

    # --------------------------------------------------
    # GET LINKEDIN MEMBER ID + AUTHOR URN
    # --------------------------------------------------

    try:

        linkedin_data = (
            await get_linkedin_member_id(
                access_token=access_token
            )
        )

        author_urn = (
            linkedin_data.get(
                "author_urn"
            )
        )

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=(
                "Unable to get LinkedIn member profile: "
                f"{str(e)}"
            )
        )

    # --------------------------------------------------
    # AUTHOR URN VALIDATION
    # --------------------------------------------------

    if not author_urn:

        raise HTTPException(
            status_code=400,
            detail=(
                "LinkedIn author URN not found"
            )
        )

    # --------------------------------------------------
    # CALCULATE TOKEN EXPIRY
    # --------------------------------------------------

    token_expiry = None

    if expires_in:

        token_expiry = (

            datetime.utcnow()

            + timedelta(
                seconds=int(
                    expires_in
                )
            )
        )

    # --------------------------------------------------
    # CHECK EXISTING LINKEDIN ACCOUNT
    # --------------------------------------------------

    existing_account = db.query(
        SocialAccount
    ).filter(

        SocialAccount.organization_id
        == user.organization_id,

        SocialAccount.platform
        == "linkedin"

    ).first()

    # --------------------------------------------------
    # RECONNECT EXISTING LINKEDIN ACCOUNT
    # --------------------------------------------------

    if existing_account:

        existing_account.access_token = (
            access_token
        )

        # Save actual LinkedIn Author URN
        existing_account.account_name = (
            author_urn
        )

        existing_account.token_expiry = (
            token_expiry
        )

        existing_account.connected_at = (
            datetime.utcnow()
        )

        db.commit()

        db.refresh(
            existing_account
        )

        return {

            "message": (
                "LinkedIn account reconnected successfully"
            ),

            "id": (
                existing_account.id
            ),

            "organization_id": (
                existing_account.organization_id
            ),

            "platform": (
                existing_account.platform
            ),

            "account_name": (
                existing_account.account_name
            ),

            "author_urn": (
                existing_account.account_name
            ),

            "token_expiry": (
                existing_account.token_expiry
            ),

            "connected_at": (
                existing_account.connected_at
            )
        }

    # --------------------------------------------------
    # CREATE NEW LINKEDIN ACCOUNT
    # --------------------------------------------------

    social_account = SocialAccount(

        organization_id=(
            user.organization_id
        ),

        platform="linkedin",

        # Save actual LinkedIn Author URN
        account_name=author_urn,

        access_token=access_token,

        token_expiry=token_expiry,

        connected_at=datetime.utcnow()
    )

    db.add(
        social_account
    )

    db.commit()

    db.refresh(
        social_account
    )

    return {

        "message": (
            "LinkedIn account connected successfully"
        ),

        "id": (
            social_account.id
        ),

        "organization_id": (
            social_account.organization_id
        ),

        "platform": (
            social_account.platform
        ),

        "account_name": (
            social_account.account_name
        ),

        "author_urn": (
            social_account.account_name
        ),

        "token_expiry": (
            social_account.token_expiry
        ),

        "connected_at": (
            social_account.connected_at
        )
    }


# ==========================================================
# DISCONNECT SOCIAL ACCOUNT
# ==========================================================

@router.delete("/{account_id}")
def disconnect_social_account(

    account_id: int,

    user: User = Depends(
        get_current_user
    ),

    db: Session = Depends(
        get_db
    )

):

    account = db.query(
        SocialAccount
    ).filter(

        SocialAccount.id
        == account_id,

        SocialAccount.organization_id
        == user.organization_id

    ).first()

    if not account:

        raise HTTPException(
            status_code=404,
            detail="Social account not found"
        )

    db.delete(
        account
    )

    db.commit()

    return {
        "message": (
            "LinkedIn account disconnected successfully"
        )
    }
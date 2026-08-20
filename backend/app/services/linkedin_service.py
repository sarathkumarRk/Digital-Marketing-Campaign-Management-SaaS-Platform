import httpx

from app.config import settings


# ==========================================================
# LINKEDIN URLs
# ==========================================================

LINKEDIN_TOKEN_URL = (
    "https://www.linkedin.com/oauth/v2/accessToken"
)

LINKEDIN_USERINFO_URL = (
    "https://api.linkedin.com/v2/userinfo"
)


# ==========================================================
# GET LINKEDIN ACCESS TOKEN
# ==========================================================

async def get_linkedin_access_token(
    authorization_code: str
):

    data = {
        "grant_type": "authorization_code",

        "code": authorization_code,

        "redirect_uri": (
            settings.LINKEDIN_REDIRECT_URI
        ),

        "client_id": (
            settings.LINKEDIN_CLIENT_ID
        ),

        "client_secret": (
            settings.LINKEDIN_CLIENT_SECRET
        )
    }

    headers = {
        "Content-Type": (
            "application/x-www-form-urlencoded"
        )
    }

    try:

        async with httpx.AsyncClient(
            timeout=30.0
        ) as client:

            response = await client.post(
                LINKEDIN_TOKEN_URL,
                data=data,
                headers=headers
            )

    except httpx.RequestError as e:

        raise Exception(
            f"LinkedIn token request failed: {str(e)}"
        )

    if response.status_code != 200:

        try:

            error_data = response.json()

        except Exception:

            error_data = response.text

        raise Exception(
            f"LinkedIn token error: "
            f"{error_data}"
        )

    token_data = response.json()

    access_token = token_data.get(
        "access_token"
    )

    if not access_token:

        raise Exception(
            "LinkedIn access token not found"
        )

    return token_data


# ==========================================================
# GET LINKEDIN MEMBER PROFILE
# ==========================================================

async def get_linkedin_member_id(
    access_token: str
):

    headers = {
        "Authorization": (
            f"Bearer {access_token}"
        ),

        "Accept": (
            "application/json"
        )
    }

    try:

        async with httpx.AsyncClient(
            timeout=30.0
        ) as client:

            response = await client.get(
                LINKEDIN_USERINFO_URL,
                headers=headers
            )

    except httpx.RequestError as e:

        raise Exception(
            f"LinkedIn profile request failed: {str(e)}"
        )

    if response.status_code != 200:

        try:

            error_data = response.json()

        except Exception:

            error_data = response.text

        raise Exception(
            f"LinkedIn profile error: "
            f"{error_data}"
        )

    result = response.json()

    # ======================================================
    # OPENID CONNECT MEMBER ID
    # ======================================================

    member_id = result.get(
        "sub"
    )

    if not member_id:

        raise Exception(
            "LinkedIn member ID not found"
        )

    # ======================================================
    # CREATE LINKEDIN AUTHOR URN
    # ======================================================

    author_urn = (
        f"urn:li:person:{member_id}"
    )

    return {
        "member_id": member_id,

        "author_urn": author_urn,

        "name": result.get(
            "name"
        ),

        "email": result.get(
            "email"
        ),

        "given_name": result.get(
            "given_name"
        ),

        "family_name": result.get(
            "family_name"
        ),

        "picture": result.get(
            "picture"
        ),

        "data": result
    }
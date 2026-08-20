import httpx


LINKEDIN_API_BASE_URL = (
    "https://api.linkedin.com/rest"
)


# ==========================================================
# PUBLISH LINKEDIN POST
# ==========================================================

async def publish_post(
    access_token: str,
    content: str,
    author_urn: str
):
    """
    Publish a post to LinkedIn.

    author_urn example:

    urn:li:person:xxxxxxxx
    """

    url = (
        f"{LINKEDIN_API_BASE_URL}"
        "/posts"
    )

    headers = {
        "Authorization": (
            f"Bearer {access_token}"
        ),

        "Content-Type": (
            "application/json"
        ),

        "Linkedin-Version": (
            "202408"
        ),

        "X-Restli-Protocol-Version": (
            "2.0.0"
        )
    }

    payload = {
        "author": author_urn,

        "commentary": content,

        "visibility": "PUBLIC",

        "distribution": {
            "feedDistribution": "MAIN_FEED",
            "targetEntities": [],
            "thirdPartyDistributionChannels": []
        },

        "lifecycleState": "PUBLISHED",

        "isReshareDisabledByAuthor": False
    }

    async with httpx.AsyncClient() as client:

        response = await client.post(
            url,
            headers=headers,
            json=payload
        )

    if response.status_code not in [
        200,
        201
    ]:

        try:
            error_data = response.json()

        except Exception:
            error_data = response.text

        raise Exception(
            f"LinkedIn publishing failed: "
            f"{error_data}"
        )

    return response.json()


# ==========================================================
# CHECK LINKEDIN PUBLISHING STATUS
# ==========================================================

async def check_publishing_status(
    post_id: str,
    access_token: str
):
    """
    Check publishing status.

    Note:
    LinkedIn may return the post immediately
    after successful publishing.
    """

    url = (
        f"{LINKEDIN_API_BASE_URL}"
        f"/posts/{post_id}"
    )

    headers = {
        "Authorization": (
            f"Bearer {access_token}"
        ),

        "Linkedin-Version": (
            "202408"
        ),

        "X-Restli-Protocol-Version": (
            "2.0.0"
        )
    }

    async with httpx.AsyncClient() as client:

        response = await client.get(
            url,
            headers=headers
        )

    if response.status_code != 200:

        try:
            error_data = response.json()

        except Exception:
            error_data = response.text

        return {
            "status": "Failed",
            "data": error_data
        }

    result = response.json()

    return {
        "status": "Published",
        "data": result
    }
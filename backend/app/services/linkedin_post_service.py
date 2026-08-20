import httpx


# ==========================================================
# LINKEDIN POSTS API
# ==========================================================

LINKEDIN_API_BASE_URL = (
    "https://api.linkedin.com/rest"
)


# ==========================================================
# LINKEDIN API VERSION
# ==========================================================

LINKEDIN_API_VERSION = "202604"


# ==========================================================
# PUBLISH LINKEDIN POST
# ==========================================================

async def publish_post(
    access_token: str,
    content: str,
    author_urn: str
):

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
            LINKEDIN_API_VERSION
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

    try:

        async with httpx.AsyncClient(
            timeout=30.0
        ) as client:

            response = await client.post(
                url,
                headers=headers,
                json=payload
            )

    except httpx.RequestError as e:

        raise Exception(
            f"LinkedIn request failed: {str(e)}"
        )

    # ======================================================
    # SUCCESS
    # ======================================================

    if response.status_code in [
        200,
        201
    ]:

        try:

            result = response.json()

        except ValueError:

            result = {
                "message": (
                    "Post published successfully"
                ),

                "linkedin_post_id": (
                    response.headers.get(
                        "x-restli-id"
                    )
                ),

                "response_text": response.text
            }

        return {
            "status": "Published",
            "data": result
        }

    # ======================================================
    # GET ERROR RESPONSE
    # ======================================================

    try:

        error_data = response.json()

    except ValueError:

        error_data = (
            response.text
            if response.text
            else "Empty response body"
        )

    # ======================================================
    # HANDLE DUPLICATE POST
    # ======================================================

    error_code = None

    if isinstance(
        error_data,
        dict
    ):

        input_errors = (
            error_data
            .get(
                "errorDetails",
                {}
            )
            .get(
                "inputErrors",
                []
            )
        )

        if input_errors:

            error_code = (
                input_errors[0]
                .get("code")
            )

    if (
        response.status_code == 422
        and error_code == "DUPLICATE_POST"
    ):

        return {
            "status": "Already Published",

            "data": error_data,

            "message": (
                "This exact content was already "
                "published on LinkedIn."
            )
        }

    # ======================================================
    # OTHER ERRORS
    # ======================================================

    raise Exception(
        f"LinkedIn publishing failed. "
        f"Status: {response.status_code}. "
        f"Error: {error_data}"
    )


# ==========================================================
# CHECK LINKEDIN PUBLISHING STATUS
# ==========================================================

async def check_publishing_status(
    post_id: str,
    access_token: str
):

    url = (
        f"{LINKEDIN_API_BASE_URL}"
        f"/posts/{post_id}"
    )

    headers = {
        "Authorization": (
            f"Bearer {access_token}"
        ),

        "Linkedin-Version": (
            LINKEDIN_API_VERSION
        ),

        "X-Restli-Protocol-Version": (
            "2.0.0"
        )
    }

    try:

        async with httpx.AsyncClient(
            timeout=30.0
        ) as client:

            response = await client.get(
                url,
                headers=headers
            )

    except httpx.RequestError as e:

        return {
            "status": "Failed",
            "data": str(e)
        }

    if response.status_code != 200:

        try:

            error_data = response.json()

        except ValueError:

            error_data = (
                response.text
                if response.text
                else "Empty response body"
            )

        return {
            "status": "Failed",
            "status_code": (
                response.status_code
            ),
            "data": error_data
        }

    try:

        result = response.json()

    except ValueError:

        result = {
            "response_text": response.text
        }

    return {
        "status": "Published",
        "data": result
    }
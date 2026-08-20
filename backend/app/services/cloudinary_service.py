import cloudinary
import cloudinary.uploader

from app.config import settings


cloudinary.config(
    cloud_name=settings.CLOUDINARY_CLOUD_NAME,
    api_key=settings.CLOUDINARY_API_KEY,
    api_secret=settings.CLOUDINARY_API_SECRET
)


# Campaign Images
def upload_campaign_image(file):

    result = cloudinary.uploader.upload(
        file,
        folder="campaigns/images"
    )

    return result["secure_url"]


# Marketing Creatives
def upload_marketing_creative(file):

    result = cloudinary.uploader.upload(
        file,
        folder="campaigns/creatives"
    )

    return result["secure_url"]


# Client Brand Assets
def upload_client_brand_asset(file):

    result = cloudinary.uploader.upload(
        file,
        folder="clients/brand-assets"
    )

    return result["secure_url"]


# Uploaded Documents
def upload_document(file):

    result = cloudinary.uploader.upload(
        file,
        folder="documents",
        resource_type="auto"
    )

    return result["secure_url"]
from pydantic_settings import BaseSettings


class Settings(BaseSettings):

    DATABASE_URL: str

    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # ==============================
    # Stripe
    # ==============================

    STRIPE_SECRET_KEY: str
    STRIPE_WEBHOOK_SECRET: str

    STRIPE_STARTER_PRICE_ID: str
    STRIPE_PROFESSIONAL_PRICE_ID: str
    STRIPE_ENTERPRISE_PRICE_ID: str

    STRIPE_SUCCESS_URL: str
    STRIPE_CANCEL_URL: str

    LINKEDIN_CLIENT_ID: str
    LINKEDIN_CLIENT_SECRET: str
    LINKEDIN_REDIRECT_URI: str

    # ==============================
    # SMTP
    # ==============================

    SMTP_HOST: str
    SMTP_PORT: int
    EMAIL_FROM: str
    SMTP_USERNAME: str
    SMTP_PASSWORD: str

    # ==============================
    # Cloudinary
    # ==============================

    CLOUDINARY_CLOUD_NAME: str
    CLOUDINARY_API_KEY: str
    CLOUDINARY_API_SECRET: str

    class Config:
        env_file = ".env"


settings = Settings()
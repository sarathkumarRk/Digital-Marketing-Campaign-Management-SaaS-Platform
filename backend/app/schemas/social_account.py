from pydantic import BaseModel
from datetime import datetime


class SocialAccountCreate(BaseModel):
    platform: str
    account_name: str
    access_token: str
    token_expiry: datetime | None = None


class SocialAccountResponse(BaseModel):
    id: int
    organization_id: int
    platform: str
    account_name: str
    token_expiry: datetime | None = None

    class Config:
        from_attributes = True
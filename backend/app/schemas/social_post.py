from datetime import datetime
from typing import Optional

from pydantic import BaseModel


# ==========================================================
# CREATE POST
# ==========================================================

class SocialPostCreate(BaseModel):

    campaign_id: int

    social_account_id: int

    content: str

    media_url: Optional[str] = None

    scheduled_at: Optional[datetime] = None


# ==========================================================
# SCHEDULE POST
# ==========================================================

class SocialPostSchedule(BaseModel):

    scheduled_at: datetime


# ==========================================================
# RESPONSE
# ==========================================================

class SocialPostResponse(BaseModel):

    id: int

    campaign_id: int

    social_account_id: int

    content: str

    media_url: Optional[str] = None

    scheduled_at: Optional[datetime] = None

    published_at: Optional[datetime] = None

    status: str


    class Config:

        from_attributes = True
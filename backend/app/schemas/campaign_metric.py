from pydantic import BaseModel
from datetime import datetime


class CampaignMetricCreate(BaseModel):
    campaign_id: int
    platform: str
    impressions: int = 0
    clicks: int = 0
    likes: int = 0
    shares: int = 0
    conversions: int = 0
    recorded_at: datetime


class CampaignMetricResponse(BaseModel):
    id: int
    campaign_id: int
    platform: str
    impressions: int
    clicks: int
    likes: int
    shares: int
    conversions: int
    recorded_at: datetime

    class Config:
        from_attributes = True
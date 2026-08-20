from pydantic import BaseModel
from datetime import datetime


class CampaignApprovalCreate(BaseModel):
    campaign_id: int
    client_id: int
    status: str
    comments: str | None = None


class CampaignApprovalResponse(BaseModel):
    id: int
    campaign_id: int
    client_id: int
    status: str
    comments: str | None = None
    reviewed_at: datetime | None = None

    class Config:
        from_attributes = True
from pydantic import BaseModel
from datetime import date


class CampaignCreate(BaseModel):
    client_id: int
    name: str
    description: str | None = None
    budget: float
    start_date: date
    end_date: date
    status: str = "Draft"


class CampaignResponse(BaseModel):
    id: int
    organization_id: int
    client_id: int
    name: str
    description: str | None = None
    budget: float
    start_date: date
    end_date: date
    status: str

    class Config:
        from_attributes = True
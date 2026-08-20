from pydantic import BaseModel
from datetime import datetime


class SubscriptionCreate(BaseModel):
    organization_id: int
    plan: str


class SubscriptionResponse(BaseModel):
    id: int
    organization_id: int
    stripe_subscription_id: str
    plan: str
    status: str
    current_period_end: datetime | None = None

    class Config:
        from_attributes = True
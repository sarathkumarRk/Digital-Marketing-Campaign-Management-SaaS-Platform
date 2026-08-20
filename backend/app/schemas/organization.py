from pydantic import BaseModel


class OrganizationCreate(BaseModel):
    name: str
    subscription_plan: str


class OrganizationResponse(BaseModel):
    id: int
    name: str
    subscription_plan: str
    stripe_customer_id: str | None = None

    class Config:
        from_attributes = True
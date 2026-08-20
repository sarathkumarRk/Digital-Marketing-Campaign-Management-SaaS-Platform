from pydantic import BaseModel


class ClientCreate(BaseModel):
    company_name: str
    contact_name: str
    email: str
    phone: str | None = None


class ClientResponse(BaseModel):
    id: int
    organization_id: int
    company_name: str
    contact_name: str
    email: str
    phone: str | None = None

    class Config:
        from_attributes = True
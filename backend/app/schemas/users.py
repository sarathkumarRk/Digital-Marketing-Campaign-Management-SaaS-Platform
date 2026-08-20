from pydantic import BaseModel
from datetime import datetime


class UserResponse(BaseModel):
    id: int
    organization_id: int
    full_name: str
    email: str
    role: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True
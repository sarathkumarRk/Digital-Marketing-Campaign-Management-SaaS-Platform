from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.organization import Organization

from app.depen import (
    super_admin_required,
)

from app.schemas.users import UserResponse


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


# Super Admin - View All Users
@router.get(
    "/all",
    response_model=list[UserResponse]
)
def get_all_users(
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    return db.query(User).all()

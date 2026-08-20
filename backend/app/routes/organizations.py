from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.organization import Organization
from app.depen import super_admin_required


router = APIRouter(
    prefix="/organizations",
    tags=["Organizations"]
)


# Super Admin - View All Organizations
@router.get("/")
def get_all_organizations(
    user=Depends(super_admin_required),
    db: Session = Depends(get_db)
):
    return db.query(Organization).all()
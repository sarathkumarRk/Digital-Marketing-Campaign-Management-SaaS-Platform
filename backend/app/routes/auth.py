from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.organization import Organization
from app.models.user import User

from app.schemas.auth import (
    RegisterRequest,
    LoginRequest,
    TokenResponse
)

from app.security import (
    hash_password,
    verify_password,
    create_access_token
)


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

@router.post("/register")
def register(
    data: RegisterRequest,
    db: Session = Depends(get_db)
):
    existing_user = db.query(User).filter(
        User.email == data.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    allowed_roles = [
        "super_admin",
        "organization_admin",
        "marketing_manager",
        "client"
    ]

    if data.role not in allowed_roles:
        raise HTTPException(
            status_code=400,
            detail="Invalid registration role"
        )

    # Organization Admin

    if data.role == "organization_admin":

        if not data.organization_name:
            raise HTTPException(
                status_code=400,
                detail="Organization name is required"
            )

        organization = Organization(
            name=data.organization_name,
            subscription_plan="Starter"
        )

        db.add(organization)
        db.commit()
        db.refresh(organization)

        organization_id = organization.id

    # Super Admin / Marketing Manager / Client
    else:

        if not data.organization_id:
            raise HTTPException(
                status_code=400,
                detail="Organization ID is required"
            )

        organization = db.query(
            Organization
        ).filter(
            Organization.id == data.organization_id
        ).first()

        if not organization:
            raise HTTPException(
                status_code=404,
                detail="Organization not found"
            )

        # These roles cannot create organization
        if data.organization_name:
            raise HTTPException(
                status_code=400,
                detail=(
                    "Only Organization Admin can "
                    "create an organization"
                )
            )

        organization_id = organization.id

    # Create User

    user = User(
        organization_id=organization_id,
        full_name=data.full_name,
        email=data.email,
        hashed_password=hash_password(
            data.password
        ),
        role=data.role,
        is_active=True
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return {
        "message": "Registration successful",
        "user_id": user.id,
        "organization_id": organization_id,
        "role": user.role
    }


# Login
@router.post(
    "/login",
    response_model=TokenResponse
)
def login(
    data: LoginRequest,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        data.password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="User is inactive"
        )

    token = create_access_token(
        {
            "sub": str(user.id),
            
            "role": user.role
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }
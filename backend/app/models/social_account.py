from sqlalchemy import Column, Integer, String, DateTime
from app.database import Base
from datetime import datetime


class SocialAccount(Base):
    __tablename__ = "social_accounts"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, nullable=False)
    platform = Column(String(100), nullable=False)
    account_name = Column(String(255), nullable=False)
    access_token = Column(String(500), nullable=False)
    token_expiry = Column(DateTime, nullable=True)
    connected_at = Column(DateTime, default=datetime.utcnow)
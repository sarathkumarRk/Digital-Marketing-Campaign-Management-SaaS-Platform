from sqlalchemy import Column, Integer, String, DateTime
from app.database import Base
from datetime import datetime


class Subscription(Base):
    __tablename__ = "subscriptions"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, nullable=False)
    stripe_subscription_id = Column(String(255), nullable=False)
    plan = Column(String(50), nullable=False)
    status = Column(String(50), nullable=False)
    current_period_end = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
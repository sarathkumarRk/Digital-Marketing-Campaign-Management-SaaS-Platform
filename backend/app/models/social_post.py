from sqlalchemy import Column, Integer, String, Text, DateTime
from app.database import Base


class SocialPost(Base):
    __tablename__ = "social_posts"

    id = Column(Integer, primary_key=True, index=True)
    campaign_id = Column(Integer, nullable=False)
    social_account_id = Column(Integer, nullable=False)
    content = Column(Text, nullable=False)
    media_url = Column(String(500), nullable=True)
    scheduled_at = Column(DateTime, nullable=True)
    published_at = Column(DateTime, nullable=True)
    status = Column(String(50), nullable=False, default="Draft")
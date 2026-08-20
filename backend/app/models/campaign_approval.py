from sqlalchemy import Column, Integer, String, Text, DateTime
from app.database import Base


class CampaignApproval(Base):
    __tablename__ = "campaign_approvals"

    id = Column(Integer, primary_key=True, index=True)
    campaign_id = Column(Integer, nullable=False)
    client_id = Column(Integer, nullable=False)
    status = Column(String(50), nullable=False)
    comments = Column(Text, nullable=True)
    reviewed_at = Column(DateTime, nullable=True)
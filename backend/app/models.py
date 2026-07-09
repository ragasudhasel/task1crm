from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from datetime import datetime
from .database import Base

class HCP(Base):
    __tablename__ = "hcp"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    specialization = Column(String)
    hospital = Column(String)

class Interaction(Base):
    __tablename__ = "interaction"
    id = Column(Integer, primary_key=True, index=True)
    hcp_id = Column(Integer, ForeignKey("hcp.id"), nullable=True)
    date = Column(String)
    time = Column(String)
    topic = Column(String)
    summary = Column(Text, nullable=True)
    sentiment = Column(String, nullable=True)
    outcome = Column(String, nullable=True)
    followup = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

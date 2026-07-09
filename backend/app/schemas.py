from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class HCPBase(BaseModel):
    name: str
    specialization: str
    hospital: str

class HCPResponse(HCPBase):
    id: int
    class Config:
        from_attributes = True

class InteractionBase(BaseModel):
    hcp_id: Optional[int] = None
    date: str
    time: str
    topic: str
    summary: Optional[str] = None
    sentiment: Optional[str] = None
    outcome: Optional[str] = None
    followup: Optional[str] = None

class InteractionResponse(InteractionBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

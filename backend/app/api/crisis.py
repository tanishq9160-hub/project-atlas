from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter()

class CrisisEvent(BaseModel):
    id: Optional[str] = None
    type: str
    location: dict
    severity: float
    description: str
    affected_population: int
    detected_at: datetime

@router.post("/detect")
async def detect_crisis(event: CrisisEvent):
    event.id = f"CRISIS-{datetime.now().timestamp()}"
    return event

@router.get("/current")
async def get_current_crises():
    return {"crises": []}
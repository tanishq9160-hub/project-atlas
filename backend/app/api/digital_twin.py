from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict

router = APIRouter()

class Entity(BaseModel):
    id: str
    name: str
    type: str
    status: str
    risk_level: float
    capacity: int
    availability: float
    coordinates: Dict
    relationships: List[str] = []

@router.get("/entities")
async def get_entities():
    return []

@router.get("/state")
async def get_twin_state():
    return {"entities": [], "relationships": [], "timestamp": None}
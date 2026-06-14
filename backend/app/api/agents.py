from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Optional

router = APIRouter()

class AgentStatus(BaseModel):
    agent_id: str
    name: str
    status: str
    last_activity: Optional[str]
    tasks_completed: int
    current_task: Optional[str]

@router.get("/status")
async def get_agents_status():
    agents = [
        {"agent_id": "CRISIS_DETECT", "name": "Crisis Detection Agent", "status": "active", "last_activity": None, "tasks_completed": 0, "current_task": None},
        {"agent_id": "IMPACT_ASSESS", "name": "Impact Assessment Agent", "status": "idle", "last_activity": None, "tasks_completed": 0, "current_task": None},
    ]
    return agents

@router.get("/logs/{agent_id}")
async def get_agent_logs(agent_id: str, limit: int = 100):
    return []
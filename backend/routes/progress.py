from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/progress", tags=["Coach Progress"])

class TaskUpdate(BaseModel):
    task_id: int
    completed: bool

@router.get("/track")
async def get_progress():
    return {
        "streak": 3,
        "completion_percentage": 33,
        "daily_tasks": [
            {"id": 1, "text": "Review React.js Hooks", "done": False},
            {"id": 2, "text": "Solve 2 LeetCode problems (Arrays)", "done": True},
            {"id": 3, "text": "Update Resume Summary", "done": False}
        ]
    }

@router.post("/track")
async def update_task(update: TaskUpdate):
    return {
        "status": "success",
        "message": f"Task {update.task_id} updated.",
        "new_streak": 3
    }

@router.get("/reminders")
async def get_reminders():
    return {
        "type": "motivational",
        "message": "Great things are not done by impulse, but by a series of small things brought together. Stay consistent today."
    }

from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter(prefix="/roadmap", tags=["Coach Roadmap"])

# In-memory storage for the active session (since we have no user auth yet)
SESSION_DB = {}

class UserInput(BaseModel):
    resume_id: str
    company: str
    timeframe: str
    level: str
    skills: List[str]
    domain: str

class GenerateRequest(BaseModel):
    resume_id: str

@router.post("/collect-user-input")
async def collect_input(req: UserInput):
    # Store the payload for later context
    SESSION_DB[req.resume_id] = req.dict()
    return {"status": "success", "message": "User configuration saved."}

@router.post("/generate")
async def generate_roadmap(req: GenerateRequest):
    user_data = SESSION_DB.get(req.resume_id)
    if not user_data:
        return {"status": "error", "message": "User input not found. Please submit goal parameters first."}

    timeframe = user_data["timeframe"]
    domain = user_data["domain"]
    company = user_data["company"]

    # Simulating dynamic conditional generation
    months = []
    
    if "Month" in timeframe or "Year" in timeframe:
        if timeframe == "1 Month":
            phases = [
                {"title": f"Core {domain} Concepts", "tasks": ["Syntax & Data Structures", "Framework specific components"]},
                {"title": f"Advanced {domain} Application", "tasks": ["State Management", "API Integrations"]},
                {"title": "System Design Basics", "tasks": ["Client-Server Model", "Data Flow"]},
                {"title": f"{company} Interview Prep", "tasks": [f"{company} Company specific mocks", "Behavioral & Leadership Patterns"]},
            ]
            months = [{"month": "Month 1 (Intensive)", "phases": phases}]
        else: # 3 Months+
            months = [
                {
                    "month": "Month 1: Foundation",
                    "phases": [
                        {"title": f"Core {domain} Concepts", "tasks": ["Basic Syntax", "Data Structures Fundamentals", "Algorithms Base"]},
                        {"title": "Domain Mastery", "tasks": [f"Deep dive into {domain} typical tools", "Version Control & Testing"]}
                    ]
                },
                {
                    "month": "Month 2: Scaling",
                    "phases": [
                        {"title": "Architecture & Design", "tasks": ["System Design", "Scalability"]},
                        {"title": "Portfolio Building", "tasks": ["Mid-scale project architecture", "Code Review simulations"]}
                    ]
                },
                {
                    "month": "Month 3: Interview Prep",
                    "phases": [
                        {"title": f"{company} Specifics", "tasks": [f"{company} recurring questions", "Mock Interviews"]},
                        {"title": "Final Review", "tasks": ["Behavioral questions", "Resume tuning"]}
                    ]
                }
            ]

    # Assign initial state parameters so DailyTracker can fetch tasks
    SESSION_DB[f"{req.resume_id}_roadmap"] = months
    SESSION_DB[f"{req.resume_id}_progress"] = {"day": 1, "completed_count": 0}

    return {
        "status": "success",
        "roadmap": months
    }

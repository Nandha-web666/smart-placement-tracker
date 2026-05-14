from fastapi import APIRouter
from pydantic import BaseModel
import random

from vector_db.client import endee_client

router = APIRouter(prefix="/jobs", tags=["Jobs"])

class MatchRequest(BaseModel):
    resume_id: str

@router.post("/match")
async def match_jobs(req: MatchRequest):
    # In a real app we would get the resume embedding from Endee
    # then search against Job descriptions.
    
    # Mocking matching response
    return {
        "status": "success",
        "matches": [
            {
                "job_id": "job-001",
                "title": "Senior Frontend Engineer",
                "company": "TechVision AI",
                "match_score": 92.5,
                "missing_skills": ["GraphQL"]
            },
            {
                "job_id": "job-002",
                "title": "Full-Stack Developer",
                "company": "NextGen Systems",
                "match_score": 85.0,
                "missing_skills": ["Docker", "AWS"]
            },
            {
                "job_id": "job-003",
                "title": "React UI Architect",
                "company": "Stellar Web",
                "match_score": 78.2,
                "missing_skills": ["Redux Toolkit", "Framer Motion"]
            }
        ]
    }

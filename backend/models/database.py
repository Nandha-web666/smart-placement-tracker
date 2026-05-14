from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class User(BaseModel):
    id: Optional[str] = None
    email: str
    name: str

class ResumeAnalysis(BaseModel):
    score: int
    missing_skills: List[str]
    matched_skills: List[str]
    recommendations: List[str]

class JobMatch(BaseModel):
    job_id: str
    title: str
    company: str
    match_score: float
    missing_skills: List[str]

class Application(BaseModel):
    id: Optional[str] = None
    job_title: str
    company: str
    status: str
    date_applied: datetime

# Pymongo database wrapper can be initialized in main and passed around, 
# for mock purposes we may use simple instances

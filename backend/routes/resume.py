from fastapi import APIRouter, UploadFile, File, HTTPException
import uuid
from pydantic import BaseModel

from services.resume_parser import extract_text_from_pdf
from services.ai_service import ai_service
from vector_db.client import endee_client

router = APIRouter(prefix="/resume", tags=["Resume"])

@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        
    contents = await file.read()
    text = extract_text_from_pdf(contents)
    
    if not text.strip():
        text = "Mocked Resume Content"  # For demo purposes if extraction fails
        
    doc_id = str(uuid.uuid4())
    embedding = ai_service.get_embedding(text)
    
    # Store in Endee DB
    endee_client.insert_embedding(
        doc_id=doc_id, 
        embedding=embedding, 
        metadata={"filename": file.filename, "text_snippet": text[:200]}
    )
    
    analysis = ai_service.analyze_resume_text(text)
    
    return {
        "status": "success",
        "doc_id": doc_id,
        "analysis": analysis
    }

class SkillGapRequest(BaseModel):
    resume_id: str

@router.post("/skill-gap")
async def get_skill_gap(req: SkillGapRequest):
    # normally fetch the vector and run it against target job embeddings
    return {
        "status": "success",
        "gap_analysis": {
            "missing_skills": ["Docker", "Kubernetes", "GraphQL", "AWS"],
            "weak_areas": [
                "Lack of cloud deployment experience in recent roles.",
                "System design fundamentals not explicitly detailed.",
                "No CI/CD pipeline building shown."
            ],
            "suggestions": [
                "Deploy your next side project to AWS using Docker.",
                "Add a section detailing the architecture of your biggest project."
            ]
        }
    }

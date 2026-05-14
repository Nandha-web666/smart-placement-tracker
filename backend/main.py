from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from routes import resume, jobs, recommendations, roadmap, progress

app = FastAPI(
    title="AI Placement Tracker",
    description="Backend API for Resume Intelligence and Placement Tracking",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For dev, allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(resume.router, prefix="/api/v1")
app.include_router(jobs.router, prefix="/api/v1")
app.include_router(recommendations.router, prefix="/api/v1")
app.include_router(roadmap.router, prefix="/api/v1")
app.include_router(progress.router, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "Welcome to AI Placement Tracker API. Use /docs to view Swagger UI."}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

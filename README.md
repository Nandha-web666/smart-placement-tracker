# AI Placement Tracker & Resume Intelligence System

A high-fidelity, modular, full-stack platform designed to help students track placements, analyze resumes, and get intelligent career recommendations.

## 🎯 Architecture & Features

This project features a clean separation between the frontend and backend architectures:

- **Frontend (`/frontend`)**: React.js customized with Vite, Framer Motion for buttery-smooth animations, and Lucide for iconography. Features a dark-themed glassmorphism aesthetic tailored to deliver a premium startup-grade user experience.
- **Backend (`/backend`)**: FastAPI-based architecture designed for speed and modularity.
- **Vector DB Integration**: Utilizes the **Endee** vector database system (wrapper via `client.py`) to manage high-dimensional embeddings generated from resumes, enabling semantic job matching capabilities.
- **AI Integration**: Implements a dedicated AI Service (`ai_service.py`) and Resume Parser to perform RAG-style skill extraction and job matching scoring.

## 🔗 Project Structure

```
├── backend/
│   ├── main.py                # FastAPI Application Entry
│   ├── routes/                # API Endpoints
│   │   ├── resume.py
│   │   ├── jobs.py
│   │   └── recommendations.py
│   ├── services/              # Core Logic
│   │   ├── ai_service.py      # LLM / Embeddings integration
│   │   └── resume_parser.py   # PDF text extraction
│   ├── endee/
│   │   └── client.py          # Endee Vector DB standard wrapper
│   ├── models/                # Pydantic schemas & MongoDB Config
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Routing
│   │   ├── index.css          # Premium Global Theme & Glassmorphism vars
│   │   ├── pages/             # AuthPage, LandingPage, Dashboard
│   │   └── components/        # Sidebar, ResumeUploader, etc.
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🚀 Setup & Execution 

### 1. Backend 
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
   *(Ensure you have libraries like `fastapi`, `uvicorn`, `motor`, `pymupdf`, `openai` installed if not mapped in reqs)*
3. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   Server will run at `http://localhost:8000`.

### 2. Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the necessary node modules:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Visit the local network URL provided by Vite.

## 🧠 Endee Vector DB Usage

In this architecture, **Endee** is configured to handle the semantic similarities between the extracted embeddings of uploaded resumes and available job descriptions. The `endee_client` interface allows storing documents and executing cosine similarity queries directly without latency bottlenecks.

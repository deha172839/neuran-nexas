# FastAPI app initialization
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.db import Base, engine
from config import settings
from routers import auth, workspace, upload, analysis
from models import user, workspace as workspace_model, paper

Base.metadata.create_all(bind=engine)

os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
os.makedirs(settings.VECTOR_STORE_PATH, exist_ok=True)
os.makedirs(settings.EXPORT_DIR, exist_ok=True)

app = FastAPI(title="ResearchPilot AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api")
app.include_router(workspace.router, prefix="/api")
app.include_router(upload.router, prefix="/api")
app.include_router(analysis.router, prefix="/api")


@app.get("/")
def root():
    return {"status": "ResearchPilot AI Backend Running"}


@app.get("/health")
def health():
    return {"status": "ok"}

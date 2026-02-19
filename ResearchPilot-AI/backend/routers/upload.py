import os
import shutil
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from database.db import get_db
from models.paper import Paper
from models.workspace import Workspace
from routers.auth import get_current_user
from services.pdf_processor import process_pdf
from services.vector_store import add_documents
from config import settings

router = APIRouter(prefix="/upload", tags=["upload"])

os.makedirs(settings.UPLOAD_DIR, exist_ok=True)


@router.post("/")
async def upload_file(
    workspace_id: int,
    files: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    workspace = db.query(Workspace).filter(
        Workspace.id == workspace_id,
        Workspace.user_id == current_user.id
    ).first()

    if not workspace:
        raise HTTPException(status_code=404, detail="Workspace not found")

    file_location = os.path.join(settings.UPLOAD_DIR, files.filename)

    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(files.file, buffer)

    text_chunks = process_pdf(files)
    add_documents(text_chunks)

    new_paper = Paper(
        filename=files.filename,
        file_path=file_location,
        workspace_id=workspace.id
    )

    db.add(new_paper)
    db.commit()
    db.refresh(new_paper)

    return {
        "message": "File uploaded and processed successfully",
        "paper_id": new_paper.id
    }

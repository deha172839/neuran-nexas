from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.db import get_db
from models.workspace import Workspace
from routers.auth import get_current_user
from agents.analysis_agent import analyze_papers
from agents.gap_detector_agent import detect_research_gaps
from agents.qa_agent import answer_question

router = APIRouter(prefix="/analysis", tags=["analysis"])


@router.post("/analyze/{workspace_id}")
async def run_analysis(
    workspace_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    workspace = db.query(Workspace).filter(
        Workspace.id == workspace_id,
        Workspace.user_id == current_user.id
    ).first()

    if not workspace:
        raise HTTPException(status_code=404, detail="Workspace not found")

    result = await analyze_papers()

    return {
        "workspace_id": workspace_id,
        "analysis": result
    }


@router.post("/gaps/{workspace_id}")
async def run_gap_detection(
    workspace_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    workspace = db.query(Workspace).filter(
        Workspace.id == workspace_id,
        Workspace.user_id == current_user.id
    ).first()

    if not workspace:
        raise HTTPException(status_code=404, detail="Workspace not found")

    result = await detect_research_gaps()

    return {
        "workspace_id": workspace_id,
        "gaps": result
    }


@router.post("/ask/{workspace_id}")
async def ask_question(
    workspace_id: int,
    question: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    workspace = db.query(Workspace).filter(
        Workspace.id == workspace_id,
        Workspace.user_id == current_user.id
    ).first()

    if not workspace:
        raise HTTPException(status_code=404, detail="Workspace not found")

    result = await answer_question(question)

    return {
        "workspace_id": workspace_id,
        "question": question,
        "answer": result
    }

from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from database.db import get_db
from models.workspace import Workspace
from routers.auth import get_current_user
from jose import JWTError, jwt
from models.user import User
from config import settings

router = APIRouter(prefix="/workspaces", tags=["workspaces"])


@router.post("/")
def create_workspace(
    name: str,
    description: str = "",
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    workspace = Workspace(
        name=name,
        description=description,
        user_id=current_user.id
    )

    db.add(workspace)
    db.commit()
    db.refresh(workspace)

    return {
        "id": workspace.id,
        "name": workspace.name,
        "description": workspace.description
    }


@router.get("/")
def list_workspaces(
    request: Request,
    db: Session = Depends(get_db),
):
    """
    Return workspaces for the authenticated user if a valid Bearer token is provided.
    If no token or invalid token is present, return an empty list (avoid 401 on frontend).
    """
    auth_header = request.headers.get("authorization")
    current_user = None

    if auth_header and auth_header.lower().startswith("bearer "):
        token = auth_header.split(" ", 1)[1]
        try:
            payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
            email: str = payload.get("sub")
            if email:
                current_user = db.query(User).filter(User.email == email).first()
        except JWTError:
            current_user = None

    if current_user:
        workspaces = db.query(Workspace).filter(
            Workspace.user_id == current_user.id
        ).all()
    else:
        workspaces = []

    return [
        {
            "id": ws.id,
            "name": ws.name,
            "description": ws.description
        }
        for ws in workspaces
    ]


@router.delete("/{workspace_id}")
def delete_workspace(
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

    db.delete(workspace)
    db.commit()

    return {"message": "Workspace deleted successfully"}

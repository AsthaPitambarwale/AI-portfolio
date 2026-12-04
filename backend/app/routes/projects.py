import json
import os
import secrets
from typing import List, Optional

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..models import Project
from ..vector_store import vector_store
from .chat import get_db

router = APIRouter(prefix="/projects", tags=["projects"])

ALLOWED_CATEGORIES = {"AI/ML", "Full Stack", "Frontend", "Backend"}


def require_admin(x_admin_key: Optional[str] = Header(default=None)):
    expected = os.getenv("ADMIN_KEY")
    if not expected:
        raise HTTPException(503, "ADMIN_KEY is not set on the server, so adding projects is disabled.")
    if not x_admin_key or not secrets.compare_digest(x_admin_key, expected):
        raise HTTPException(401, "Wrong admin key.")


class ProjectIn(BaseModel):
    title: str = Field(..., min_length=1, max_length=120)
    description: str = Field(default="", max_length=600)
    image: str = Field(default="", max_length=500)
    tags: List[str] = Field(default_factory=list)
    categories: List[str] = Field(default_factory=list)
    demo_link: str = Field(default="", max_length=500)
    code_link: str = Field(default="", max_length=500)
    featured: bool = False


def _out(p: Project) -> dict:
    return {
        "id": p.id,
        "title": p.title,
        "description": p.description or "",
        "image": p.image or "",
        "tags": json.loads(p.tags or "[]"),
        "categories": json.loads(p.categories or "[]"),
        "demoLink": p.demo_link or "",
        "codeLink": p.code_link or "",
        "featured": bool(p.featured),
    }


def _apply(p: Project, data: ProjectIn):
    cats = [c for c in data.categories if c in ALLOWED_CATEGORIES]
    p.title = data.title.strip()
    p.description = data.description.strip()
    p.image = data.image.strip()
    p.tags = json.dumps([t.strip() for t in data.tags if t.strip()])
    p.categories = json.dumps(cats or ["Full Stack"])
    p.demo_link = data.demo_link.strip()
    p.code_link = data.code_link.strip()
    p.featured = data.featured


@router.get("")
def list_projects(db: Session = Depends(get_db)):
    rows = db.query(Project).order_by(Project.id.desc()).all()
    return [_out(p) for p in rows]


@router.post("", dependencies=[Depends(require_admin)], status_code=201)
def create_project(data: ProjectIn, db: Session = Depends(get_db)):
    p = Project()
    _apply(p, data)
    db.add(p)
    db.commit()
    db.refresh(p)
    vector_store.rebuild(db)  # chatbot learns the new project immediately
    return _out(p)


@router.put("/{project_id}", dependencies=[Depends(require_admin)])
def update_project(project_id: int, data: ProjectIn, db: Session = Depends(get_db)):
    p = db.get(Project, project_id)
    if not p:
        raise HTTPException(404, "Project not found.")
    _apply(p, data)
    db.commit()
    db.refresh(p)
    vector_store.rebuild(db)
    return _out(p)


@router.delete("/{project_id}", dependencies=[Depends(require_admin)])
def delete_project(project_id: int, db: Session = Depends(get_db)):
    p = db.get(Project, project_id)
    if not p:
        raise HTTPException(404, "Project not found.")
    db.delete(p)
    db.commit()
    vector_store.rebuild(db)
    return {"deleted": project_id}


@router.get("/admin/check", dependencies=[Depends(require_admin)])
def check_admin():
    return {"ok": True}

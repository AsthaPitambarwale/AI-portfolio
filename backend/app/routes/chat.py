from typing import List

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..ai_service import AIServiceError, generate_ai_response
from ..database import SessionLocal

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class HistoryItem(BaseModel):
    role: str
    content: str = Field(..., max_length=2000)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    history: List[HistoryItem] = Field(default_factory=list, max_length=12)  # previous turns, for follow-up questions


@router.post("/chat")
def chat_endpoint(payload: ChatRequest, db: Session = Depends(get_db)):
    message = payload.message.strip()
    if not message:
        raise HTTPException(status_code=400, detail="Please enter a message.")
    try:
        return {"response": generate_ai_response(message, db, [h.model_dump() for h in payload.history])}
    except AIServiceError as e:
        raise HTTPException(status_code=e.status_code, detail=e.message)

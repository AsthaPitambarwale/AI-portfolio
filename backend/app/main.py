import logging
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, SessionLocal, engine
from .models import Resume
from .resume_faq import build_chunks
from .resume_seed import RESUME_CHUNKS
from . import live_sources
from .routes import chat, projects
from .vector_store import vector_store

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Portfolio AI Backend")

Base.metadata.create_all(bind=engine)

# CORS: set ALLOWED_ORIGINS="https://your-site.vercel.app,http://localhost:5173" in production
origins = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "*").split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,  # "*" + credentials is not allowed by browsers; we use a header key instead
    allow_methods=["*"],
    allow_headers=["*"],
)


def seed_resume():
    """The resume lives in resume_seed.py, so re-sync it on every start (edits take effect on restart)."""
    db = SessionLocal()
    try:
        db.query(Resume).delete()
        for item in RESUME_CHUNKS + build_chunks():
            # items use the key "id" (older code wrongly read "section" -> KeyError on a fresh DB)
            db.add(Resume(section=item.get("id") or item.get("section", ""), content=item["content"]))
        db.commit()
        vector_store.rebuild(db)
    finally:
        db.close()


seed_resume()
live_sources.refresh_async(force=True)  # learn admin-added / GitHub projects in the background

app.include_router(chat.router)
app.include_router(projects.router)


@app.get("/")
@app.get("/health")
def health():
    return {"status": "ok", "chunks_indexed": len(vector_store.texts)}

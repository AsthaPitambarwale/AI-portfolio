from datetime import datetime, timezone

from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text

from .database import Base


def _now():
    return datetime.now(timezone.utc)


class Resume(Base):
    """Resume chunks used by the chatbot (re-seeded from resume_seed.py on every start)."""

    __tablename__ = "resume"

    id = Column(Integer, primary_key=True, index=True)
    section = Column(String, index=True)
    content = Column(Text)


class Project(Base):
    """Projects added from the admin form (/#admin). tags/categories are JSON strings."""

    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, default="")
    image = Column(String, default="")
    tags = Column(Text, default="[]")
    categories = Column(Text, default="[]")
    demo_link = Column(String, default="")
    code_link = Column(String, default="")
    featured = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), default=_now)


class ProjectOverride(Base):
    """
    Edits to projects that live OUTSIDE the database (your curated list and GitHub repos).
    `key` is the normalized code URL. Any non-empty field replaces the original value.
    """

    __tablename__ = "project_overrides"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String, unique=True, index=True, nullable=False)
    # None = default behaviour, True = force show, False = force hide
    visible = Column(Boolean, nullable=True)
    title = Column(String, default="")
    description = Column(Text, default="")
    image = Column(String, default="")
    categories = Column(Text, default="")  # JSON list, empty string = keep original

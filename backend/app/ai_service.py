import logging
import os
import re
from typing import List, Optional

import requests
from sqlalchemy.orm import Session

from .database import BASE_DIR  # also loads backend/.env
from . import live_sources
from .resume_faq import UNIVERSAL_FALLBACK, route_intent
from .vector_store import norm_url, vector_store

logger = logging.getLogger("portfolio.ai")

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

_MD_LINK = re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)")
_BARE_URL = re.compile(r"(?<![\(\[])\bhttps?://[^\s)\]>\"']+")
_REFUSAL = re.compile(r"(don't|do not|doesn't|does not|cannot|can't|no) (have|find|know|provide|see|contain)[^.]{0,60}(information|details|data|context|resume|portfolio)", re.I)


class AIServiceError(Exception):
    """Raised for problems the visitor should see as a friendly message."""

    def __init__(self, message: str, status_code: int = 502):
        super().__init__(message)
        self.message = message
        self.status_code = status_code


# ---------------------------------------------------------------------------------------- helpers
def _answer_part(chunk: str) -> str:
    """FAQ chunks look like 'Question: ... \\nAnswer: ...'; return only the answer."""
    if "Answer:" in chunk:
        return chunk.split("Answer:", 1)[1].strip()
    return chunk.strip()


def _local_answer(chunks: List[str]) -> str:
    """Answer straight from the best matching data (used when the AI provider is down / has no key)."""
    for c in chunks:
        a = _answer_part(c)
        if a:
            return a if len(a) < 900 else a[:880].rsplit(" ", 1)[0] + "…"
    return UNIVERSAL_FALLBACK


def sanitize_links(text: str) -> str:
    """Remove any link the model made up: only URLs that exist in the knowledge base (or mailto) are kept."""
    allowed = vector_store.allowed_urls

    def ok(url: str) -> bool:
        u = norm_url(url)
        return u in allowed or u.startswith("mailto:") and u in allowed

    text = _MD_LINK.sub(lambda m: m.group(0) if ok(m.group(2)) else m.group(1), text)
    text = _BARE_URL.sub(lambda m: m.group(0) if ok(m.group(0)) else "", text)
    return re.sub(r"[ \t]{2,}", " ", text).strip()


def _retrieval_query(question: str, history: Optional[List[dict]]) -> str:
    """Very short follow-ups ('and the second one?') borrow the previous user question for searching."""
    if history and len(question.split()) <= 4:
        prev = [h["content"] for h in history if h.get("role") == "user"]
        if prev:
            return f"{prev[-1]} {question}"
    return question


# ---------------------------------------------------------------------------------------- main entry
def generate_ai_response(user_question: str, db: Session, history: Optional[List[dict]] = None) -> str:
    api_key = os.getenv("OPENROUTER_API_KEY")
    model = os.getenv("OPENROUTER_MODEL", "openai/gpt-4o-mini")
    referer = os.getenv("SITE_URL", "http://localhost:5173")
    history = [h for h in (history or []) if h.get("role") in ("user", "assistant") and h.get("content")][-6:]

    live_sources.refresh_async()  # non-blocking: picks up newly added projects every 30 minutes

    if not vector_store.texts:
        raise AIServiceError("Resume data is empty. Restart the backend to re-seed it.", 500)

    # 1) find the facts
    intent = route_intent(user_question)
    chunks, best = vector_store.search_scored(_retrieval_query(user_question, history), k=5)
    routed = vector_store.get_section(intent) if intent else None

    if intent == "personal" and routed:  # private topics: always the same polite answer, no AI involved
        return _answer_part(routed)
    if routed:
        chunks = [routed] + [c for c in chunks if c != routed][:4]
    elif best <= 0:  # nothing in the data matches this question at all
        return UNIVERSAL_FALLBACK

    context = "\n---\n".join(chunks)

    # 2) no key configured -> still answer from the data instead of showing an error
    if not api_key:
        logger.warning("OPENROUTER_API_KEY missing: answering from the knowledge base only")
        return _local_answer(chunks)

    system = f"""You are the AI assistant on the portfolio website of Astha Pitambarwale (AI/ML & Generative AI developer in training at C-DAC, and Full Stack developer).
You are NOT Astha; talk about her in the third person ("she").

Rules:
1. Answer ONLY from the CONTEXT. Visitors may call her "she", "her", "the candidate", "the person", "the applicant", "this developer" or even "you/your" - always mean Astha.
2. You can answer any kind of question about her (skills, projects, studies, experience, certificates, strengths, goals, fit for a role, links, contact). You may summarise or combine facts from the context, but never invent facts, numbers, dates, employers or links.
3. If the visitor asks for a link / profile / project / GitHub / LinkedIn / CV / email (or a link clearly helps), include it as a markdown link like [label](url). Only use URLs that appear in the context.
4. If the context does not contain the answer, or the question is personal/private, or unrelated to Astha, reply with exactly this sentence and nothing else: "{UNIVERSAL_FALLBACK}"
5. Be concise (about 6 sentences or a short bullet list), friendly and professional. Reply in the language of the question.
6. Earlier messages are only for understanding follow-up questions."""

    messages = [{"role": "system", "content": system}]
    messages += [{"role": h["role"], "content": str(h["content"])[:500]} for h in history]
    messages.append({"role": "user", "content": f"CONTEXT:\n{context}\n\nQUESTION: {user_question}"})

    payload = {"model": model, "messages": messages, "max_tokens": 500, "temperature": 0.2}
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": referer,
        "X-Title": "Astha Portfolio AI",
    }

    # 3) ask the model; if the provider has any problem, fall back to the best matching facts
    try:
        resp = requests.post(OPENROUTER_URL, headers=headers, json=payload, timeout=30)
        data = resp.json()
        if resp.status_code != 200 or "error" in data:
            logger.error("OpenRouter error %s: %s", resp.status_code, data)
            return _local_answer(chunks)
        text = data["choices"][0]["message"]["content"].strip()
    except (requests.exceptions.RequestException, ValueError, KeyError, IndexError, AttributeError):
        logger.exception("OpenRouter call failed")
        return _local_answer(chunks)

    text = sanitize_links(text)
    if not text or (_REFUSAL.search(text) and len(text) < 220):
        return UNIVERSAL_FALLBACK  # one consistent wording for "not in the data"
    return text

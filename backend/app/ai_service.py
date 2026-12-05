import logging
import os

import requests
from sqlalchemy.orm import Session

from .database import BASE_DIR  # also loads backend/.env
from .vector_store import vector_store

logger = logging.getLogger("portfolio.ai")

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"


class AIServiceError(Exception):
    """Raised for problems the visitor should see as a friendly message."""

    def __init__(self, message: str, status_code: int = 502):
        super().__init__(message)
        self.message = message
        self.status_code = status_code


def generate_ai_response(user_question: str, db: Session) -> str:
    # Read env at call time so changing .env + restart always works
    api_key = os.getenv("OPENROUTER_API_KEY")
    model = os.getenv("OPENROUTER_MODEL", "openai/gpt-4o-mini")
    referer = os.getenv("SITE_URL", "http://localhost:5173")

    if not api_key:
        logger.error("OPENROUTER_API_KEY missing (looked for %s/.env)", BASE_DIR)
        raise AIServiceError("The AI assistant is not configured yet.", 503)

    try:
        chunks = vector_store.search(user_question, k=5)
    except Exception:
        logger.exception("Retrieval failed")
        raise AIServiceError("I couldn't look up the resume right now.", 500)

    if not chunks:
        raise AIServiceError("Resume data is empty. Restart the backend to re-seed it.", 500)

    resume_text = "\n---\n".join(chunks)

    prompt = f"""You are the professional portfolio assistant of Astha Pitambarwale
(AI/ML & Generative AI developer in training at C-DAC, and Full Stack developer).

Rules:
- Answer only using the RESUME CONTEXT below (it may contain Question/Answer entries - use the matching Answer).
- For general AI/ML concept questions (e.g. "what is clustering"), explain briefly using the context and link it to what Astha is learning at C-DAC.
- Keep answers short, clear and professional (max ~5 sentences).
- For a simple greeting, greet back and invite questions about skills, projects, or the C-DAC AI/ML course.
- Do not invent facts. If the answer is not in the context, reply exactly:
"I don't have that information in the resume."

RESUME CONTEXT:
{resume_text}

USER QUESTION:
{user_question}
"""

    payload = {
        "model": model,
        "messages": [
            {"role": "system", "content": "You are a professional portfolio AI assistant."},
            {"role": "user", "content": prompt},
        ],
        "max_tokens": 400,
        "temperature": 0.2,
    }
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": referer,
        "X-Title": "Astha Portfolio AI",
    }

    try:
        resp = requests.post(OPENROUTER_URL, headers=headers, json=payload, timeout=30)
    except requests.exceptions.Timeout:
        raise AIServiceError("The AI took too long to answer. Please try again.", 504)
    except requests.exceptions.RequestException:
        logger.exception("OpenRouter network error")
        raise AIServiceError("Couldn't reach the AI provider. Please try again.", 502)

    try:
        data = resp.json()
    except ValueError:
        logger.error("OpenRouter returned non-JSON (%s): %s", resp.status_code, resp.text[:300])
        raise AIServiceError("The AI provider returned an unexpected reply.", 502)

    if resp.status_code != 200 or "error" in data:
        logger.error("OpenRouter error %s: %s", resp.status_code, data)
        if resp.status_code in (401, 403):
            raise AIServiceError("The AI API key is invalid or expired.", 503)
        if resp.status_code == 402:
            raise AIServiceError("The AI provider has run out of credits.", 503)
        if resp.status_code == 429:
            raise AIServiceError("Too many requests right now. Please try again in a moment.", 429)
        raise AIServiceError("The AI provider is having trouble. Please try again.", 502)

    try:
        return data["choices"][0]["message"]["content"].strip()
    except (KeyError, IndexError, AttributeError):
        logger.error("Unexpected OpenRouter payload: %s", data)
        raise AIServiceError("The AI returned an empty answer. Please try again.", 502)

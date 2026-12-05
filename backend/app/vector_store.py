"""
Lightweight retrieval for the resume chatbot (BM25 keyword ranking, pure Python).

The old version used sentence-transformers + torch (~2 GB). That does not fit on free hosting
(Render/Railway free tiers run out of RAM/disk), which made the chatbot crash on deploy.
BM25 over ~30 short resume chunks is fast, tiny, and works well for a portfolio.
"""
import json
import math
import re
from collections import Counter
from typing import List

from sqlalchemy.orm import Session

from .models import Project, Resume

_TOKEN = re.compile(r"[a-z0-9+#.]+")
_STOP = {
    "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "is", "are", "was", "were",
    "with", "what", "which", "who", "does", "do", "did", "her", "his", "she", "he", "about",
    "me", "you", "your", "tell", "has", "have", "how", "can", "any", "at", "by", "it", "this",
    "good", "use", "uses", "used", "using", "know", "knows", "make", "made", "work", "works", "much", "many",
}


def _stem(t: str) -> str:
    """Tiny plural/-ing stemmer so 'projects' matches 'project' and 'certificates' matches 'certificate'."""
    if len(t) > 4 and t.endswith("ies"):
        return t[:-3] + "y"
    if len(t) > 3 and t.endswith("s") and not t.endswith("ss"):
        return t[:-1]
    return t


def _tokens(text: str) -> List[str]:
    out = []
    for raw in _TOKEN.findall(text.lower()):
        t = raw.strip(".")
        if t and t not in _STOP:
            out.append(_stem(t))
    return out


class ResumeVectorStore:
    def __init__(self):
        self.texts: List[str] = []
        self._tf: List[Counter] = []
        self._df: Counter = Counter()
        self._avg_len = 1.0

    def build(self, texts: List[str]) -> None:
        self.texts = list(texts)
        self._tf = [Counter(_tokens(t)) for t in self.texts]
        self._df = Counter()
        for tf in self._tf:
            self._df.update(tf.keys())
        lengths = [sum(tf.values()) for tf in self._tf]
        self._avg_len = (sum(lengths) / len(lengths)) if lengths else 1.0

    def rebuild(self, db: Session) -> None:
        """Re-index resume chunks + every project that was added from the admin form."""
        texts = [r.content for r in db.query(Resume).all()]
        for p in db.query(Project).order_by(Project.id).all():
            tags = ", ".join(json.loads(p.tags or "[]"))
            cats = ", ".join(json.loads(p.categories or "[]"))
            texts.append(
                f"Project: {p.title}. {p.description or ''} "
                f"Categories: {cats}. Tech stack: {tags}. "
                f"Live demo: {p.demo_link or 'n/a'}. Code: {p.code_link or 'n/a'}."
            )
        self.build(texts)

    def search(self, query: str, k: int = 4) -> List[str]:
        q = _tokens(query)
        if not self.texts:
            return []
        n = len(self.texts)
        k1, b = 1.5, 0.75
        scored = []
        for i, tf in enumerate(self._tf):
            length = sum(tf.values()) or 1
            score = 0.0
            for term in q:
                f = tf.get(term, 0)
                if not f:
                    continue
                df = self._df.get(term, 0)
                idf = math.log(1 + (n - df + 0.5) / (df + 0.5))
                score += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * length / self._avg_len))
            scored.append((score, i))
        scored.sort(reverse=True)
        hits = [self.texts[i] for s, i in scored[:k] if s > 0]
        # Nothing matched (e.g. "hi", "tell me about her") -> give the general profile chunks
        return hits or self.texts[:k]


vector_store = ResumeVectorStore()

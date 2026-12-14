"""
Lightweight retrieval for the resume chatbot (BM25 keyword ranking, pure Python, no heavy ML dependency).

New in this version
  * Pronouns / descriptions of the owner ("she", "her", "the candidate", "the person", "you", "your" ...) are
    understood as "Astha", so "how is the candidate?" or "what are your skills?" find the right facts.
  * search_scored() also returns how relevant the best match was, so the chatbot can say
    "contact her by email" instead of guessing when nothing in the data matches.
  * Every URL that exists in the data is remembered (allowed_urls) so the chatbot can never show an invented link.
  * "Extra" texts (projects added later from the admin page / GitHub) can be mixed in without a restart.
"""
import json
import math
import re
from collections import Counter
from typing import Dict, List, Optional, Set, Tuple

from sqlalchemy.orm import Session

from .models import Project, Resume

_TOKEN = re.compile(r"[a-z0-9+#.]+")
_URL = re.compile(r"https?://[^\s)\]>\"']+|mailto:[^\s)\]>\"']+")

_STOP = {
    "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "is", "are", "was", "were",
    "with", "what", "which", "who", "does", "do", "did", "about",
    "me", "tell", "has", "have", "how", "can", "any", "at", "by", "it", "this",
    "good", "use", "uses", "used", "using", "know", "knows", "make", "made", "work", "works", "much", "many",
    "please", "give", "show", "share", "s", "i", "am", "be", "been", "there", "that", "if", "so", "also", "like", "want",
}

# Words visitors use for the portfolio owner -> all mean "astha"
_OWNER_WORDS = {
    "she", "her", "hers", "herself", "he", "him", "his", "himself", "candidate", "applicant", "person",
    "girl", "woman", "lady", "developer", "engineer", "programmer", "fresher", "owner", "creator",
    "pitambarwale", "pitamberwale", "astha",
}
# Words addressed to the assistant that usually still mean the owner ("what are your skills?")
_YOU_WORDS = {"you", "your", "yours", "yourself"}


def _stem(t: str) -> str:
    """Tiny plural stemmer so 'projects' matches 'project' and 'certificates' matches 'certificate'."""
    if len(t) > 4 and t.endswith("ies"):
        return t[:-3] + "y"
    if len(t) > 3 and t.endswith("s") and not t.endswith("ss"):
        return t[:-1]
    return t


def _tokens(text: str) -> List[str]:
    out: List[str] = []
    for raw in _TOKEN.findall(text.lower()):
        t = raw.strip(".")
        if not t:
            continue
        if t in _OWNER_WORDS:
            out.append("astha")
            continue
        if t in _YOU_WORDS:
            out.extend([t, "astha"])
            continue
        if t in _STOP:
            continue
        out.append(_stem(t))
    return out


def _urls_in(text: str) -> Set[str]:
    return {u.rstrip(".,;:!?)") for u in _URL.findall(text)}


def _question_variants(text: str) -> List[Set[str]]:
    """Token sets of the 'Question: a | b | c' variants of an FAQ chunk (empty for other chunks)."""
    if "Question:" not in text:
        return []
    head = text.split("Question:", 1)[1].split("\nAnswer:", 1)[0]
    return [set(_tokens(v)) for v in head.split("|") if v.strip()]


def norm_url(u: str) -> str:
    return u.strip().rstrip("/.,;:!?)").lower()


class ResumeVectorStore:
    def __init__(self):
        self.texts: List[str] = []
        self._tf: List[Counter] = []
        self._df: Counter = Counter()
        self._avg_len = 1.0
        self.by_section: Dict[str, str] = {}
        self.allowed_urls: Set[str] = set()
        self._variants: List[List[Set[str]]] = []
        self._base: List[str] = []
        self._extra: List[str] = []

    # ------------------------------------------------------------------ indexing
    def build(self, texts: List[str]) -> None:
        self.texts = list(texts)
        self._tf = [Counter(_tokens(t)) for t in self.texts]
        self._df = Counter()
        for tf in self._tf:
            self._df.update(tf.keys())
        self._variants = [_question_variants(t) for t in self.texts]
        lengths = [sum(tf.values()) for tf in self._tf]
        self._avg_len = (sum(lengths) / len(lengths)) if lengths else 1.0
        self.allowed_urls = {norm_url(u) for t in self.texts for u in _urls_in(t)}

    def rebuild(self, db: Session) -> None:
        """Index resume chunks + projects stored in the database + any 'extra' (live) texts."""
        rows = db.query(Resume).all()
        self.by_section = {r.section: r.content for r in rows}
        base = [r.content for r in rows]
        for p in db.query(Project).order_by(Project.id).all():
            tags = ", ".join(json.loads(p.tags or "[]"))
            cats = ", ".join(json.loads(p.categories or "[]"))
            base.append(
                f"Project: {p.title}. {p.description or ''} Categories: {cats}. Tech stack: {tags}. "
                f"Live demo: {p.demo_link or 'n/a'}. Code: {p.code_link or 'n/a'}."
            )
        self._base = base
        self.build(base + self._extra)

    def set_extra(self, texts: List[str]) -> None:
        """Projects added from the admin page or synced from GitHub; safe to call while the app is running."""
        self._extra = list(texts)
        self.build(self._base + self._extra)

    # ------------------------------------------------------------------ search
    def get_section(self, key: str) -> Optional[str]:
        return self.by_section.get(key)

    def search_scored(self, query: str, k: int = 4) -> Tuple[List[str], float]:
        """Return (best chunks, score of the best chunk). Score 0 means nothing in the data matches."""
        q = _tokens(query)
        if not self.texts or not q:
            return [], 0.0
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
            if score > 0 and self._variants[i]:
                # the visitor's question (almost) equals one of the stored questions -> strong boost
                qs = set(q)
                best = max(len(qs & v) / len(qs | v) for v in self._variants[i] if v | qs)
                if best >= 0.5:
                    score += 8 * best * best
            scored.append((score, i))
        scored.sort(reverse=True)
        hits = [(s, i) for s, i in scored[:k] if s > 0]
        return [self.texts[i] for _, i in hits], (hits[0][0] if hits else 0.0)

    def search(self, query: str, k: int = 4) -> List[str]:
        hits, _ = self.search_scored(query, k)
        return hits or self.texts[:k]


vector_store = ResumeVectorStore()

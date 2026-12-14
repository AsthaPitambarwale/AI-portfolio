"""
Keeps the chatbot up to date with projects that are NOT in the code:
  * projects you added in /#admin   (saved in portfolio-config.json in your GitHub repo)
  * GitHub repos you switched on in /#admin (or with the topic "portfolio" / featured ones)
It downloads those two public sources in the background (at start-up and then every 30 minutes) and adds one
searchable card per project, including clickable links. Failures are ignored: the chatbot just keeps what it has.

Environment variables (all optional - defaults match your repo):
  GITHUB_TOKEN      optional GitHub personal access token to avoid API rate limits
  GITHUB_USERNAME   default AsthaPitambarwale
  CONFIG_REPO       default AsthaPitambarwale/AI-portfolio
  CONFIG_BRANCH     default main
  CONFIG_PATH       default frontend/public/portfolio-config.json
  PORTFOLIO_CONFIG_URL  full URL override
  LIVE_SOURCES=off  turn this feature off
"""
import json
import logging
import os
import re
import threading
import time
from pathlib import Path
from typing import Dict, List

import requests

from .projects_snapshot import PROJECTS
from .vector_store import norm_url, vector_store

log = logging.getLogger("portfolio.live")

TTL_SECONDS = 30 * 60
FEATURED = [
    (re.compile(r"music.{0,3}cluster|cluster.{0,3}music", re.I), ["AI/ML"]),
    (re.compile(r"adverse.{0,3}outcome|outcome.{0,3}hospital", re.I), ["AI/ML"]),
]
AI_TOPICS = {
    "ai-ml",
    "aiml",
    "machine-learning",
    "deep-learning",
    "genai",
    "generative-ai",
    "nlp",
    "computer-vision",
    "data-science",
}

_state = {"ts": 0.0, "running": False}


def _get(url: str):
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "astha-portfolio-chatbot",
    }
    token = os.getenv("GITHUB_TOKEN")
    if token and "api.github.com" in url:
        headers["Authorization"] = f"Bearer {token}"

    r = requests.get(url, timeout=8, headers=headers)
    r.raise_for_status()
    return r.json()


def _read_local() -> Dict:
    """Local development: read frontend/public/portfolio-config.json from this computer."""
    rel = os.getenv("CONFIG_PATH", "frontend/public/portfolio-config.json")
    path = Path(__file__).resolve().parents[2] / rel
    try:
        return json.loads(path.read_text(encoding="utf-8")) if path.is_file() else {}
    except Exception as e:
        log.warning("Could not read local %s (%s)", path, e)
        return {}


def _prettify(name: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[-_]+", " ", name)).strip().title()


def _card(title: str, desc: str, cats: List[str], tags: List[str], demo: str, code: str, important: bool) -> str:
    links = []
    if demo:
        links.append(f"[Live demo]({demo})")
    if code:
        links.append(f"[Code on GitHub]({code})")
    star = " Astha marked this as one of her important (highlighted) projects." if important else ""
    return (
        f"Project: {title}. {desc or ''} Categories: {', '.join(cats) or 'Full Stack'}.{star} Tech: {', '.join(tags) or 'n/a'}. "
        f"Question: link to {title} | {title} github link | {title} live demo | {title} code | tell me about {title}\n"
        f"Answer: {title} - " + (" · ".join(links) or "no public links yet") + "."
    )


def _guess_categories(repo: dict) -> List[str]:
    topics = {t.lower() for t in repo.get("topics") or []}
    if topics & AI_TOPICS:
        return ["AI/ML"]
    lang = repo.get("language") or ""
    if lang in ("HTML", "CSS", "SCSS"):
        return ["Frontend"]
    if lang in ("Python", "PHP", "Java", "Go"):
        return ["Backend"]
    return ["Full Stack"]


def build_extra_texts() -> List[str]:
    if os.getenv("LIVE_SOURCES", "on").lower() == "off":
        return []
    repo = os.getenv("CONFIG_REPO", "AsthaPitambarwale/AI-portfolio")
    branch = os.getenv("CONFIG_BRANCH", "main")
    cfg_path = os.getenv("CONFIG_PATH", "frontend/public/portfolio-config.json")
    default_url = "/".join(["https://githubusercontent.com", repo, branch, cfg_path])
    url = os.getenv("PORTFOLIO_CONFIG_URL") or default_url
    user = os.getenv("GITHUB_USERNAME", "AsthaPitambarwale")

    cfg: Dict = {}
    try:
        cfg = _get(url) or {}
    except Exception as e:
        cfg = _read_local()
        if cfg:
            log.info("GitHub copy of portfolio-config.json not available (%s) - using the local file instead", e)
        else:
            log.info(
                "portfolio-config.json not available on GitHub (%s) and no local file found. "
                "Push frontend/public/portfolio-config.json to a PUBLIC repo, or ignore this message.",
                e,
            )

    overrides = {norm_url(k): v for k, v in (cfg.get("overrides") or {}).items()}
    settings = cfg.get("settings") or {}
    sync_on = settings.get("githubSync", True)
    mode = settings.get("githubMode", "approved")
    user = settings.get("githubUsername") or user

    texts: List[str] = []

    # 1) projects added with the admin form
    for p in cfg.get("projects") or []:
        texts.append(
            _card(
                p.get("title", "Untitled"),
                p.get("description", ""),
                p.get("categories") or [],
                p.get("tags") or [],
                p.get("demoLink", ""),
                p.get("codeLink", ""),
                bool(p.get("important")),
            )
        )

    # 2) curated projects that were marked important in the admin
    for p in PROJECTS:
        ov = overrides.get(norm_url(p["code"]))
        if ov and ov.get("important"):
            texts.append(
                f"Important project: {p['title']} is one of the projects Astha marked as important (highlighted with a star on her portfolio). "
                f"Links: [Code on GitHub]({p['code']})" + (f" · [Live demo]({p['demo']})" if p["demo"] else "") + "."
            )

    # 3) GitHub repos shown on the portfolio
    if sync_on:
        repos_url = f"https://github.com{user}/repos?per_page=100&sort=pushed"
        try:
            repos = _get(repos_url)
        except Exception as e:
            log.info("GitHub repo list not available (%s)", e)
            repos = []
        curated_keys = {norm_url(p["code"]) for p in PROJECTS}
        for r in repos:
            key = norm_url(r.get("html_url", ""))
            if r.get("fork") or r.get("archived") or key in curated_keys:
                continue
            ov = overrides.get(key, {})
            text = f"{r.get('name', '').replace('-', ' ').replace('_', ' ')} {r.get('description') or ''}"
            feat = next((cats for rx, cats in FEATURED if rx.search(text)), None)
            topics = r.get("topics") or []
            visible = ov.get("visible")
            if visible is None:
                visible = mode == "all" or bool(feat) or "portfolio" in topics
                if "no-portfolio" in topics:
                    visible = False
            if not visible:
                continue
            cats = ov.get("categories") or feat or _guess_categories(r)
            texts.append(
                _card(
                    ov.get("title") or _prettify(r.get("name", "")),
                    ov.get("description") or r.get("description") or "",
                    cats,
                    [t for t in [r.get("language")] + topics if t][:8],
                    (r.get("homepage") or "").strip(),
                    r.get("html_url", ""),
                    bool(ov.get("important")),
                )
            )
    return texts


def refresh() -> None:
    try:
        texts = build_extra_texts()
        vector_store.set_extra(texts)
        _state["ts"] = time.time()
        log.info("Chatbot knowledge refreshed: %d live project cards", len(texts))
    except Exception:
        log.exception("Live refresh failed")
    finally:
        _state["running"] = False


def refresh_async(force: bool = False) -> None:
    """Start a background refresh (never blocks a request). Skips if one ran in the last 30 minutes."""
    if _state["running"] or (not force and time.time() - _state["ts"] < TTL_SECONDS):
        return
    _state["running"] = True
    threading.Thread(target=refresh, daemon=True).start()

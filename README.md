# Astha Pitambarwale – AI/ML & GenAI + Full Stack Portfolio

React + Vite + Tailwind frontend, FastAPI backend with a RAG chatbot.

**Section order:** Home → About (animated neural network) → **C-DAC AI/ML learning** → Skills (AI/ML row first, Full Stack second) → Projects (AI/ML first) → Certificates → Contact (animated RAG pipeline).

---

## 🚀 Run locally

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # then fill in OPENROUTER_API_KEY and ADMIN_KEY
uvicorn app.main:app --reload
```
Check it: open http://127.0.0.1:8000/health → `{"status":"ok","chunks_indexed":...}`.
You no longer need to run `resume_seed.py` – the resume is loaded automatically on every start.

### Frontend
```bash
cd frontend
npm install
npm run dev                     # http://localhost:5173
```
Locally the frontend talks to `http://127.0.0.1:8000` automatically.

---

## ➕ Adding new projects (no code!)

Projects come from three sources, merged automatically (duplicates removed by repo URL):

| Source | How | Needs backend? |
|---|---|---|
| **GitHub auto-sync** | Push a public repo. It appears on the site (cached 30 min). | No |
| **Admin form** | Open `https://your-site/#admin`, enter your `ADMIN_KEY`, fill the form. | Yes |
| **Curated list** | `frontend/src/data/projects.ts` (your original 21, with custom screenshots) | No |

**Control GitHub categories with repo Topics** (repo page → ⚙ next to "About"):
`ai-ml`, `genai`, `llm`, `rag`, `machine-learning`, `deep-learning` → **AI/ML** ·
`fullstack` / `frontend` / `backend` → that category · `no-portfolio` → hide the repo.
Without topics it guesses from the language and words in the description (Jupyter Notebook → AI/ML).

Settings (username, ignore list, "only show repos with topic X") are in `frontend/src/config.ts`.

The admin form also has **"Quick fill from a GitHub URL"**. Projects added there are also taught to the chatbot immediately.

---

## 🤖 Chatbot

Fixed in this version:
* `ai_service.py` had a syntax error (`"model" = ...`) – the backend crashed on start. Fixed.
* The seed used the key `section` but the data uses `id` → crashed on a fresh database. Fixed.
* Removed `torch` + `sentence-transformers` (~2 GB, fails on free hosting) → lightweight BM25 retrieval.
* The frontend defaulted to `127.0.0.1` even in production → visitors saw errors. Now it shows a friendly "offline" message and uses `VITE_API_URL`.
* Errors are friendly sentences, with timeouts for sleeping free hosts.

### Deploy
1. **Backend** (Render / Railway): start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
   Env vars: `OPENROUTER_API_KEY`, `OPENROUTER_MODEL`, `ADMIN_KEY`, `ALLOWED_ORIGINS=https://your-site.vercel.app`, `SITE_URL`, and **`DATABASE_URL`** (free Postgres from Neon/Supabase).
   > Without `DATABASE_URL`, SQLite is wiped on every redeploy, so projects added through the form disappear. GitHub auto-sync is unaffected.
2. **Frontend** (Vercel/Netlify): set `VITE_API_URL=https://your-backend-url`.

## 🔧 Editing content
* C-DAC modules: `frontend/src/data/learning.ts` (also update the `cdac_course` chunk in `backend/app/resume_seed.py` so the chatbot matches).
* Chatbot knowledge: `backend/app/resume_seed.py`, then restart the backend.

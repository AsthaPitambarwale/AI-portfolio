# 🚀 AI Portfolio Assistant | Intelligent Developer Portfolio

# 🚀 AI Portfolio Assistant

\<h3 align="center">Your Professional Journey, Powered by AI.\</h3>

\<p align="center">   An intelligent developer portfolio that transforms the traditional recruiter experience into an interactive AI-powered conversation. \</p>

\<p align="center">   \<a href="[https://ai-portfolio-ruddy-nu.vercel.app/](https://ai-portfolio-ruddy-nu.vercel.app/)">     \<img src="[https://img.shields.io/badge/EXPLORE_LIVE_PORTFOLIO-7C3AED?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/EXPLORE_LIVE_PORTFOLIO-7C3AED?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Explore Live Portfolio"/>   \</a>   \<a href="[https://github.com/AsthaPitambarwale/AI-portfolio](https://github.com/AsthaPitambarwale/AI-portfolio)">     \<img src="[https://img.shields.io/badge/VIEW_SOURCE_CODE-24292F?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/VIEW_SOURCE_CODE-24292F?style=for-the-badge\&logo=github\&logoColor=white)" alt="View Source Code"/>   \</a> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Generative_AI-RAG-8B5CF6?style=flat-square](https://img.shields.io/badge/Generative_AI-RAG-8B5CF6?style=flat-square)" alt="Generative AI"/>   \<img src="[https://img.shields.io/badge/Frontend-React\_&\_TypeScript-3178C6?style=flat-square](https://img.shields.io/badge/Frontend-React_&_TypeScript-3178C6?style=flat-square)" alt="React TypeScript"/>   \<img src="[https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square)" alt="FastAPI"/>   \<img src="[https://img.shields.io/badge/Database-PostgreSQL-4169E1?style=flat-square](https://img.shields.io/badge/Database-PostgreSQL-4169E1?style=flat-square)" alt="PostgreSQL"/>   \<img src="[https://img.shields.io/badge/Integration-GitHub_API-181717?style=flat-square&logo=github](https://img.shields.io/badge/Integration-GitHub_API-181717?style=flat-square\&logo=github)" alt="GitHub API"/> \</p>

---

### 💡 Beyond a Traditional Portfolio

What if recruiters could interview your portfolio before interviewing you?

This project combines **Generative AI, Retrieval-Augmented Generation (RAG), and full-stack engineering** to create an intelligent assistant that helps recruiters discover my skills, projects, technical expertise, and learning journey through natural-language conversations.

**Explore. Ask. Discover.**


<p align="center">
  <a href="https://ai-portfolio-ruddy-nu.vercel.app/">
    <img src="https://img.shields.io/badge/🌐_Live_Demo-Visit_Portfolio-7C3AED?style=for-the-badge" alt="Live Portfolio"/>
  </a>
  <a href="https://github.com/AsthaPitambarwale/AI-portfolio">
    <img src="https://img.shields.io/badge/💻_Source_Code-GitHub-181717?style=for-the-badge&logo=github" alt="GitHub"/>
  </a>
</p>

---
---

## 💡 Project Overview

What if recruiters could interview your portfolio before interviewing you?

**AI Portfolio Assistant** is an interactive, AI-powered developer portfolio designed to make professional information accessible through natural-language conversations.

Instead of browsing through static sections, recruiters can interact with an AI assistant to explore my technical skills, projects, education, learning journey, and development experience.

The application combines Generative AI, lightweight Retrieval-Augmented Generation (RAG), automated GitHub synchronization, database integration, and full-stack development.

The goal is simple: transform a traditional portfolio into an intelligent, dynamic professional experience.

## ✨ Key Features

| Feature                      | Description                                                                 |
| ---------------------------- | --------------------------------------------------------------------------- |
| 🤖 AI Portfolio Assistant    | Answers recruiter questions about my profile, skills and projects.          |
| 🧠 RAG-Based Retrieval       | Uses BM25 to retrieve relevant portfolio information before LLM generation. |
| 🔄 GitHub Synchronization    | Automatically discovers public repositories and their metadata.             |
| 📂 Dynamic Project Discovery | Combines GitHub projects, curated projects and admin-added projects.        |
| 🛠️ Admin Dashboard          | Enables project management without directly modifying frontend code.        |
| 🗄️ Database Integration     | Uses SQLAlchemy with SQLite/PostgreSQL support.                             |
| ⚡ Configurable LLM           | Integrates language models through OpenRouter.                              |
| 🌐 Full-Stack Deployment     | Separately deployed frontend and backend.                                   |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Recruiter / Visitor] --> B[React + TypeScript Frontend]

    B --> C[Portfolio Interface]
    B --> D[AI Chat Interface]
    B --> E[Project Explorer]

    D --> F[FastAPI Backend]

    F --> G[Portfolio Knowledge Base]
    G --> H[Text Processing]
    H --> I[BM25 Retrieval]

    I --> J[Relevant Context]
    J --> K[Prompt Construction]
    K --> L[OpenRouter API]
    L --> M[Configured LLM]
    M --> N[Generated Response]
    N --> D

    E --> O[GitHub API]
    F --> P[SQLAlchemy]
    P --> Q[(SQLite / PostgreSQL)]
```

## 🧠 Understanding the AI Assistant

The chatbot is built around a lightweight Retrieval-Augmented Generation workflow.

A conventional chatbot may generate responses from its pretrained knowledge. However, a portfolio assistant needs to answer questions based on specific professional information.

To address this, I implemented a retrieval-based approach.

### How the RAG pipeline works

**1. Portfolio Knowledge**

The backend maintains structured information about my:

- Technical skills
- Projects
- Education
- Learning journey
- Professional profile

**2. Text Processing**

Portfolio information is prepared and divided into manageable text chunks.

**3. BM25 Retrieval**

BM25 (Best Matching 25) ranks relevant text based on keyword matching and term statistics.

**4. Context Preparation**

The most relevant information is selected and combined with the recruiter's question.

**5. LLM Integration**

The contextual prompt is sent to a configurable language model through OpenRouter.

**6. Response Generation**

The generated answer is returned to the frontend and displayed in the chatbot.

### Why BM25 instead of embeddings?

I chose BM25 as a lightweight retrieval approach rather than introducing a heavyweight sentence-transformer and vector-database pipeline.

Advantages:

- Lower dependency overhead.
- Reduced memory requirements.
- Simpler deployment.
- Fast keyword-based retrieval.
- Easier integration with a structured portfolio knowledge base.

**Technical distinction:** This implementation uses lexical retrieval, not embedding-based semantic search. Semantic retrieval is a potential future enhancement.

## 🔄 Automated GitHub Synchronization

One of the interesting aspects of this project is that project discovery does not depend entirely on manually maintained frontend data.

The application combines three sources:

| Source           | Purpose                                                |
| ---------------- | ------------------------------------------------------ |
| GitHub API       | Discovers public repositories.                         |
| Curated Projects | Displays manually maintained projects and screenshots. |
| Admin Dashboard  | Adds and manages projects through the backend.         |

Additional capabilities:

- Repository discovery using GitHub profile information.
- Project categorization using repository topics and metadata.
- Duplicate prevention using repository URLs.
- 30-minute caching to reduce repeated API requests.
- Exclusion support through the `no-portfolio` topic.

## 🛠️ Admin Dashboard

The admin dashboard provides a way to maintain portfolio projects dynamically.

Features include:

- Adding new projects.
- Quick-filling information from GitHub repository URLs.
- Managing descriptions and categories.
- Updating project links.
- Making admin-added projects available to the chatbot knowledge base.

Admin-managed project information is stored in the backend database.

## 💻 Technology Stack

| Layer                | Technologies                     |
| -------------------- | -------------------------------- |
| Frontend             | React, TypeScript, Vite          |
| Styling              | Tailwind CSS                     |
| Backend              | Python, FastAPI                  |
| AI Integration       | OpenRouter API, configurable LLM |
| Retrieval            | BM25                             |
| Database             | PostgreSQL, SQLite               |
| ORM                  | SQLAlchemy                       |
| External Integration | GitHub API                       |
| Frontend Deployment  | Vercel / Netlify                 |
| Backend Deployment   | Render / Railway                 |
| Database Hosting     | Neon / Supabase PostgreSQL       |

## 📁 Project Structure

```text
AI-portfolio/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── ai_service.py
│   │   ├── resume_seed.py
│   │   ├── models.py
│   │   ├── database.py
│   │   └── ...
│   │
│   ├── requirements.txt
│   ├── .env.example
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   │   ├── projects.ts
│   │   │   └── learning.ts
│   │   ├── config.ts
│   │   └── ...
│   │
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## ⚙️ Local Installation

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git
- OpenRouter API key

### 1. Clone the repository

```bash
git clone https://github.com/AsthaPitambarwale/AI-portfolio.git

cd AI-portfolio
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the environment.

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create the environment configuration:

```bash
copy .env.example .env
```

For Linux / macOS:

```bash
cp .env.example .env
```

Configure your `.env` file:

```env
OPENROUTER_API_KEY=your_api_key
OPENROUTER_MODEL=your_supported_model_id

ADMIN_KEY=your_secure_admin_key

ALLOWED_ORIGINS=http://localhost:5173
SITE_URL=http://localhost:5173

DATABASE_URL=sqlite:///./portfolio.db
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend:

`http://127.0.0.1:8000`

API health check:

`http://127.0.0.1:8000/health`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend:

`http://localhost:5173`

## 🌐 Deployment

The application uses separate frontend and backend deployments.

**Frontend — Vercel**

Configure:

```env
VITE_API_URL=https://your-backend-url
```

**Backend — Render / Railway**

Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Configure the backend environment variables:

- `OPENROUTER_API_KEY`
- `OPENROUTER_MODEL`
- `ADMIN_KEY`
- `ALLOWED_ORIGINS`
- `SITE_URL`
- `DATABASE_URL`

**Database**

SQLite is suitable for local development. For production, a persistent PostgreSQL database is recommended to preserve admin-managed project information across deployments.

## 🔐 Security Considerations

- Keep API keys in environment variables.
- Never commit `.env` files.
- Use a strong admin key.
- Configure allowed frontend origins.
- Use a persistent production database.
- Avoid exposing backend secrets in frontend code.

## 🧩 Engineering Challenges & Solutions

| Challenge                    | Engineering Approach                                        |
| ---------------------------- | ----------------------------------------------------------- |
| Heavy retrieval dependencies | Adopted lightweight BM25 retrieval.                         |
| Dynamic project management   | Combined GitHub synchronization and admin-managed projects. |
| Duplicate repositories       | Used repository URL-based deduplication.                    |
| Repeated GitHub requests     | Introduced caching.                                         |
| Production API configuration | Implemented configurable frontend API URLs.                 |
| Temporary database storage   | Documented persistent PostgreSQL deployment.                |
| LLM API failures             | Improved timeout handling and user-facing error messages.   |

## 🔮 Future Enhancements

- Embedding-based semantic retrieval.
- Vector database integration.
- Multi-turn conversational memory.
- Streaming AI responses.
- Retrieval evaluation and relevance benchmarking.
- Recruiter analytics dashboard.
- Improved authentication and API rate limiting.
- Automated testing and CI/CD.

## 🎓 Key Learning Outcomes

Building this project helped me understand how multiple technologies work together in a practical AI application.

Some important areas I explored:

- Designing a full-stack AI application.
- Building REST APIs using FastAPI.
- Implementing database operations with SQLAlchemy.
- Understanding the RAG architecture.
- Applying BM25 for information retrieval.
- Integrating external LLM APIs.
- Working with GitHub API automation.
- Managing frontend and backend deployment.
- Handling configuration, errors and production considerations.

## 👩‍💻 About the Developer

**Astha Pitambarwale**

AI/ML & Generative AI Enthusiast | Full-Stack Developer

I enjoy building practical applications at the intersection of Artificial Intelligence, Machine Learning, Generative AI and software engineering.

My goal is to understand the technology behind intelligent systems and transform those concepts into useful applications.

\<p align="center">
&#x20; \<a href="[https://github.com/AsthaPitambarwale](https://github.com/AsthaPitambarwale)">GitHub\</a> •
&#x20; \<a href="[https://ai-portfolio-ruddy-nu.vercel.app/](https://ai-portfolio-ruddy-nu.vercel.app/)">Portfolio\</a>
\</p>

---

\<p align="center">
&#x20; ⭐ If you find this project interesting, consider starring the repository!
&#x20; \<br/>
&#x20; \<b>Built with curiosity, experimentation and a passion for AI. 🚀\</b>
\</p>

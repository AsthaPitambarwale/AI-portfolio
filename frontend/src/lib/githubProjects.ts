import { GITHUB_SYNC, GITHUB_USERNAME } from "../config";
import type { Category, Project } from "../types";
import { canonicalTag } from "./techIcons";

interface GitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  owner: { login: string };
}

const AI_TOPICS = new Set([
  "ai", "ai-ml", "aiml", "ml", "machine-learning", "deep-learning", "genai", "generative-ai", "llm",
  "nlp", "rag", "computer-vision", "langchain", "openai", "tensorflow", "pytorch", "scikit-learn",
  "data-science", "transformers", "neural-network", "cdac", "c-dac",
]);
const AI_WORDS =
  /\b(ai|ml|llm|gpt|rag|nlp|machine learning|deep learning|neural|chatbot|classif\w*|predict\w*|computer vision|cnn|cdac|c-dac|generative)\b/i;
const BACKEND_TOPICS = new Set(["express", "nodejs", "node", "django", "flask", "fastapi", "api", "rest-api", "backend", "laravel", "mongodb", "mysql", "postgresql"]);

const CACHE_KEY = "gh-repos-v1";

function prettify(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

export function normalizeUrl(url: string): string {
  return (url || "").trim().toLowerCase().replace(/\/+$/, "").replace(/\.git$/, "");
}

/** Decide categories from topics, language and words in the name/description. */
export function categorize(repo: Pick<GitHubRepo, "name" | "description" | "language" | "topics">): Category[] {
  const topics = new Set((repo.topics ?? []).map((t) => t.toLowerCase()));
  const text = `${repo.name.replace(/[-_]/g, " ")} ${repo.description ?? ""}`;
  const cats: Category[] = [];

  const isAI =
    [...topics].some((t) => AI_TOPICS.has(t)) ||
    repo.language === "Jupyter Notebook" ||
    AI_WORDS.test(text);
  if (isAI) cats.push("AI/ML");

  // Explicit topics always win - add the topic "fullstack", "frontend" or "backend" on GitHub to force it
  if (topics.has("fullstack") || topics.has("full-stack")) cats.push("Full Stack");
  if (topics.has("frontend") || topics.has("front-end")) cats.push("Frontend");
  if (topics.has("backend") || topics.has("back-end")) cats.push("Backend");
  if (cats.some((c) => c !== "AI/ML")) return cats;

  const lang = repo.language ?? "";
  if (isAI) {
    // AI repos stay "AI/ML"; web-language ones are also a full stack app (model + UI)
    if (["JavaScript", "TypeScript", "Vue", "Svelte", "HTML"].includes(lang)) cats.push("Full Stack");
    return cats;
  }
  const hasBackendHint = [...topics].some((t) => BACKEND_TOPICS.has(t));
  if (["HTML", "CSS", "SCSS"].includes(lang)) cats.push("Frontend");
  else if (["JavaScript", "TypeScript", "Vue", "Svelte"].includes(lang)) cats.push(hasBackendHint ? "Full Stack" : "Frontend");
  else if (["Python", "PHP", "Java", "Go", "C#", "Ruby", "Kotlin"].includes(lang)) cats.push("Backend");
  else cats.push("Full Stack");

  return [...new Set(cats)];
}

export function repoToProject(repo: GitHubRepo): Project {
  const tags = [...(repo.topics ?? []), ...(repo.language ? [repo.language] : [])]
    .map(canonicalTag)
    .filter((t, i, a) => a.indexOf(t) === i)
    .slice(0, 8);
  return {
    id: `github-${repo.full_name}`,
    title: prettify(repo.name),
    description: repo.description ?? "",
    // GitHub generates a social preview card for every repo - no screenshot needed
    image: `https://opengraph.githubassets.com/portfolio/${repo.full_name}`,
    tags,
    demoLink: repo.homepage?.trim() || "",
    codeLink: repo.html_url,
    categories: categorize(repo),
    source: "github",
    updatedAt: repo.pushed_at,
  };
}

/** Fetch ONE repo (used by the admin form to auto-fill fields from a pasted GitHub URL). */
export async function fetchRepoFromUrl(url: string): Promise<Project> {
  const m = url.trim().match(/github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
  if (!m) throw new Error("That doesn't look like a GitHub repo URL.");
  const repoName = m[2].replace(/\.git$/, "");
  const res = await fetch(`https://api.github.com/repos/${m[1]}/${repoName}`);
  if (res.status === 404) throw new Error("Repo not found (is it public?).");
  if (!res.ok) throw new Error("GitHub didn't respond. Try again in a minute.");
  return repoToProject((await res.json()) as GitHubRepo);
}

function readCache(): { ts: number; data: GitHubRepo[] } | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as { ts: number; data: GitHubRepo[] }) : null;
  } catch {
    return null;
  }
}

/** Public repos of GITHUB_USERNAME as Project objects. Never throws - returns [] on failure. */
export async function fetchGithubProjects(): Promise<Project[]> {
  if (!GITHUB_SYNC.enabled) return [];

  const cached = readCache();
  const fresh = cached && Date.now() - cached.ts < GITHUB_SYNC.cacheMinutes * 60_000;
  let repos: GitHubRepo[] | null = fresh ? cached.data : null;

  if (!repos) {
    try {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
      );
      if (!res.ok) throw new Error(`GitHub ${res.status}`);
      repos = (await res.json()) as GitHubRepo[];
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: repos }));
      } catch {
        /* storage full / blocked - ignore */
      }
    } catch {
      repos = cached?.data ?? null; // rate-limited or offline: fall back to stale cache
    }
  }
  if (!repos) return [];

  const ignore = new Set(GITHUB_SYNC.ignoreRepos.map((n) => n.toLowerCase()));
  return repos
    .filter((r) => !r.archived && (GITHUB_SYNC.includeForks || !r.fork))
    .filter((r) => !ignore.has(r.name.toLowerCase()))
    .filter((r) => !(r.topics ?? []).includes("no-portfolio"))
    .filter((r) => !GITHUB_SYNC.requireTopic || (r.topics ?? []).includes(GITHUB_SYNC.requireTopic))
    .map(repoToProject);
}

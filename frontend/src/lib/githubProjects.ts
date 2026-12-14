import { FEATURED_REPOS, GITHUB_SYNC, GITHUB_USERNAME } from "../config";
import type { Category, Project } from "../types";
import { canonicalTag } from "./techIcons";

export interface GitHubRepo {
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

// AI/ML is ONLY assigned when you say so: one of these GitHub topics, a FEATURED_REPOS match,
// or by choosing it in /#admin. Words in a description never make a project "AI/ML".
const AI_TOPICS = new Set([
  "ai-ml", "aiml", "machine-learning", "deep-learning", "genai", "generative-ai", "nlp", "computer-vision", "data-science",
]);
const BACKEND_TOPICS = new Set(["express", "nodejs", "node", "django", "flask", "fastapi", "api", "rest-api", "backend", "laravel", "mongodb", "mysql", "postgresql"]);

const CACHE_KEY = "gh-repos-v3";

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

function featuredMatch(repo: Pick<GitHubRepo, "name" | "description">) {
  const text = `${repo.name.replace(/[-_]/g, " ")} ${repo.description ?? ""}`;
  return FEATURED_REPOS.find((f) => f.match.test(text));
}

export function categorize(repo: Pick<GitHubRepo, "name" | "description" | "language" | "topics">): Category[] {
  const topics = new Set((repo.topics ?? []).map((t) => t.toLowerCase()));
  const featured = featuredMatch(repo);
  if (featured) return [...featured.categories];

  const cats: Category[] = [];
  if ([...topics].some((t) => AI_TOPICS.has(t))) cats.push("AI/ML");
  if (topics.has("fullstack") || topics.has("full-stack")) cats.push("Full Stack");
  if (topics.has("frontend") || topics.has("front-end")) cats.push("Frontend");
  if (topics.has("backend") || topics.has("back-end")) cats.push("Backend");
  if (cats.length) return cats;

  const lang = repo.language ?? "";
  const hasBackendHint = [...topics].some((t) => BACKEND_TOPICS.has(t));
  if (["HTML", "CSS", "SCSS"].includes(lang)) return ["Frontend"];
  if (["JavaScript", "TypeScript", "Vue", "Svelte"].includes(lang)) return [hasBackendHint ? "Full Stack" : "Frontend"];
  if (["Python", "PHP", "Java", "Go", "C#", "Ruby", "Kotlin", "Blade"].includes(lang)) return ["Backend"];
  return ["Full Stack"];
}

export function repoToProject(repo: GitHubRepo): Project {
  const featured = featuredMatch(repo);
  const tags = [...(repo.topics ?? []), ...(repo.language ? [repo.language] : [])]
    .map(canonicalTag)
    .filter((t, i, a) => a.indexOf(t) === i)
    .slice(0, 8);
  return {
    id: `github-${repo.full_name}`,
    title: prettify(repo.name),
    description: repo.description ?? "",
    image: "", // filled from the live website / GitHub card (see lib/projectImage.ts)
    tags,
    demoLink: repo.homepage?.trim() || "",
    codeLink: repo.html_url,
    categories: categorize(repo),
    source: "github",
    updatedAt: repo.pushed_at,
    featured: !!featured,
    autoShow: !!featured || (repo.topics ?? []).includes("portfolio"),
  };
}

/** Fetch ONE repo (the admin page uses it to auto-fill the form from a pasted GitHub URL). */
export async function fetchRepoFromUrl(url: string): Promise<Project> {
  const m = url.trim().match(/github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
  if (!m) throw new Error("That doesn't look like a GitHub repo URL.");
  const repoName = m[2].replace(/\.git$/, "");
  const res = await fetch(`https://api.github.com/repos/${m[1]}/${repoName}`);
  if (res.status === 404) throw new Error("Repo not found (is it public?).");
  if (!res.ok) throw new Error("GitHub didn't respond. Try again in a minute.");
  return repoToProject((await res.json()) as GitHubRepo);
}

function cacheKey(username: string) {
  return `${CACHE_KEY}:${username.toLowerCase()}`;
}

function readCache(username: string): { ts: number; data: GitHubRepo[] } | null {
  try {
    const raw = localStorage.getItem(cacheKey(username));
    return raw ? (JSON.parse(raw) as { ts: number; data: GitHubRepo[] }) : null;
  } catch {
    return null;
  }
}

/** Forget the cached repo list so the next fetch asks GitHub again ("Sync now" in the admin). */
export function clearGithubCache(username: string = GITHUB_USERNAME) {
  try {
    localStorage.removeItem(cacheKey(username));
  } catch {
    /* ignore */
  }
}

export interface FetchOptions {
  forAdmin?: boolean; // return every repo so you can choose
  username?: string; // default: the one saved in /#admin settings, else config.ts
  enabled?: boolean; // default: GITHUB_SYNC.enabled
  force?: boolean; // skip the cache
}

/**
 * Public repos of the GitHub user as Project objects. Never throws - returns [] on failure.
 * Whether they are SHOWN is decided later (approval / overrides) in hooks/useProjects.ts.
 */
export async function fetchGithubProjects(opts: FetchOptions = {}): Promise<Project[]> {
  if (!(opts.enabled ?? GITHUB_SYNC.enabled)) return [];
  const username = (opts.username || GITHUB_USERNAME).trim();
  if (!username) return [];

  const cached = readCache(username);
  const fresh = !opts.force && cached && Date.now() - cached.ts < GITHUB_SYNC.cacheMinutes * 60_000;
  let repos: GitHubRepo[] | null = fresh ? cached.data : null;

  if (!repos) {
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`);
      if (!res.ok) throw new Error(`GitHub ${res.status}`);
      repos = (await res.json()) as GitHubRepo[];
      try {
        localStorage.setItem(cacheKey(username), JSON.stringify({ ts: Date.now(), data: repos }));
      } catch {
        /* storage full / blocked - ignore */
      }
    } catch {
      repos = cached?.data ?? null; // rate-limited or offline: use stale cache
    }
  }
  if (!repos) return [];

  const ignore = new Set(GITHUB_SYNC.ignoreRepos.map((n) => n.toLowerCase()));
  return repos
    .filter((r) => !r.archived)
    .filter((r) => opts.forAdmin || GITHUB_SYNC.includeForks || !r.fork)
    .filter((r) => (opts.forAdmin ? r.name.toLowerCase() !== username.toLowerCase() : !ignore.has(r.name.toLowerCase())))
    .filter((r) => opts.forAdmin || !(r.topics ?? []).includes("no-portfolio"))
    .map(repoToProject);
}

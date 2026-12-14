import { CONFIG_FILE, GITHUB_SYNC, GITHUB_USERNAME } from "../config";
import type { Category, Project } from "../types";

/** Settings saved from /#admin. Lives in public/portfolio-config.json inside your repo. */
export interface OverrideData {
  visible: boolean | null; // null = default behaviour, true = force show, false = force hide
  important: boolean | null; // true = ★ Important tag, null = keep original
  title: string;
  description: string;
  image: string; // "" = automatic, "live" = live-site screenshot, "/assets/projects/x.webp" = uploaded, or any https link
  categories: Category[];
}

export interface SyncSettings {
  githubSync: boolean; // pull repos from GitHub at all?
  githubMode: "approved" | "all"; // show only the ones you approved, or every public repo
  githubUsername: string;
}

export interface PortfolioConfig {
  version: 1;
  updatedAt: string;
  settings: SyncSettings;
  overrides: Record<string, OverrideData>; // key = normalized code URL of the project
  projects: Project[]; // projects added with the admin form
  knownRepos: string[]; // repos that existed at your last publish (used to mark new ones)
}

export const DEFAULT_SETTINGS: SyncSettings = {
  githubSync: GITHUB_SYNC.enabled,
  githubMode: GITHUB_SYNC.mode,
  githubUsername: GITHUB_USERNAME,
};

export const EMPTY_CONFIG: PortfolioConfig = {
  version: 1,
  updatedAt: "",
  settings: DEFAULT_SETTINGS,
  overrides: {},
  projects: [],
  knownRepos: [],
};

const CATEGORIES: Category[] = ["AI/ML", "Full Stack", "Frontend", "Backend"];

/** Accept anything (hand-edited file, older version) and return a safe config. */
export function normalizeConfig(raw: unknown): PortfolioConfig {
  const r = (raw ?? {}) as Partial<PortfolioConfig>;
  const overrides: Record<string, OverrideData> = {};
  for (const [k, v] of Object.entries(r.overrides ?? {})) {
    const o = v as Partial<OverrideData>;
    overrides[k] = {
      visible: typeof o.visible === "boolean" ? o.visible : null,
      important: typeof o.important === "boolean" ? o.important : null,
      title: o.title ?? "",
      description: o.description ?? "",
      image: o.image ?? "",
      categories: (o.categories ?? []).filter((c): c is Category => CATEGORIES.includes(c as Category)),
    };
  }
  const projects = (Array.isArray(r.projects) ? r.projects : []).map((p) => ({
    ...p,
    tags: p.tags ?? [],
    categories: p.categories?.length ? p.categories : (["Full Stack"] as Category[]),
    source: "form" as const,
    demoLink: p.demoLink ?? "",
    codeLink: p.codeLink ?? "",
    image: p.image ?? "",
  }));
  const s = (r.settings ?? {}) as Partial<SyncSettings>;
  return {
    version: 1,
    updatedAt: r.updatedAt ?? "",
    settings: {
      githubSync: typeof s.githubSync === "boolean" ? s.githubSync : DEFAULT_SETTINGS.githubSync,
      githubMode: s.githubMode === "all" ? "all" : s.githubMode === "approved" ? "approved" : DEFAULT_SETTINGS.githubMode,
      githubUsername: (s.githubUsername || DEFAULT_SETTINGS.githubUsername).trim(),
    },
    overrides,
    projects,
    knownRepos: Array.isArray(r.knownRepos) ? r.knownRepos.filter((x) => typeof x === "string") : [],
  };
}

// ---------------------------------------------------------------- where the files live

export interface RepoTarget {
  repo: string; // "owner/name"
  branch: string;
  path: string; // path of the json file inside the repo
}

const dirOf = (path: string) => path.split("/").slice(0, -1).join("/");

/** https://raw.githubusercontent.com/<repo>/<branch>/<public folder>  (images and the config are served from here too) */
export function rawBase(t: RepoTarget = CONFIG_FILE): string {
  return `https://raw.githubusercontent.com/${t.repo}/${t.branch}/${dirOf(t.path)}`;
}

/** A project image path like /assets/projects/x.webp, as a direct GitHub URL (works before Vercel finishes redeploying). */
export function rawImageUrl(publicPath: string, t: RepoTarget = CONFIG_FILE): string {
  return `${rawBase(t)}${publicPath.startsWith("/") ? "" : "/"}${publicPath}`;
}

async function tryFetchConfig(url: string): Promise<PortfolioConfig | null> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return normalizeConfig(await res.json()); // a SPA host answers index.html for a missing file -> json() throws -> null
  } catch {
    return null;
  }
}

/**
 * The settings visitors get. Two copies are read and the NEWEST wins:
 *   1) straight from GitHub (so your admin changes show up within minutes, no Vercel redeploy needed)
 *   2) the copy deployed with the site (always works, even if GitHub is unreachable or the repo is private)
 */
export async function fetchPublicConfig(): Promise<PortfolioConfig> {
  const minute = Math.floor(Date.now() / 60_000); // GitHub's CDN caches ~5 min; this keeps requests polite
  const [live, deployed] = await Promise.all([
    tryFetchConfig(`${rawBase()}/${CONFIG_FILE.path.split("/").pop()}?t=${minute}`),
    tryFetchConfig(`/portfolio-config.json?t=${Date.now()}`),
  ]);
  const found = [live, deployed].filter((c): c is PortfolioConfig => !!c);
  if (!found.length) return EMPTY_CONFIG;
  return found.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
}

/** After publishing: has the new version reached GitHub's CDN / the deployed site yet? */
export async function verifyLive(updatedAt: string): Promise<{ raw: boolean; deployed: boolean }> {
  const t = Date.now();
  const [raw, dep] = await Promise.all([
    tryFetchConfig(`${rawBase()}/${CONFIG_FILE.path.split("/").pop()}?v=${t}`),
    tryFetchConfig(`/portfolio-config.json?v=${t}`),
  ]);
  return { raw: raw?.updatedAt === updatedAt, deployed: dep?.updatedAt === updatedAt };
}

// ---------------------------------------------------------------- GitHub API (admin only)

const authHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
});

const api = (t: RepoTarget, path: string) => `https://api.github.com/repos/${t.repo}${path}`;
const enc = (p: string) => p.split("/").map(encodeURIComponent).join("/");

function fromBase64(b64: string): string {
  const bin = atob(b64.replace(/\s/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

function toBase64(text: string): string {
  let bin = "";
  new TextEncoder().encode(text).forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

/** Check access and read the current config straight from the repo (fresher than the deployed copy). */
export async function readConfigFromRepo(t: RepoTarget, token: string): Promise<PortfolioConfig> {
  const repoRes = await fetch(api(t, ""), { headers: authHeaders(token) });
  if (repoRes.status === 401) throw new Error("GitHub rejected the token. Create a new one and paste it again.");
  if (repoRes.status === 404) throw new Error(`Repo "${t.repo}" not found, or the token has no access to it. Check "Repo settings".`);
  if (!repoRes.ok) throw new Error(`GitHub error ${repoRes.status}.`);
  const info = (await repoRes.json()) as { permissions?: { push?: boolean } };
  if (info.permissions && info.permissions.push === false) {
    throw new Error("This token can read the repo but not write to it. Give it 'Contents: Read and write'.");
  }

  const res = await fetch(`${api(t, "/contents/")}${enc(t.path)}?ref=${encodeURIComponent(t.branch)}`, { headers: authHeaders(token) });
  if (res.status === 404) return EMPTY_CONFIG; // created on first publish
  if (!res.ok) throw new Error(`Could not read ${t.path} (GitHub ${res.status}). Check the branch and path in "Repo settings".`);
  const data = (await res.json()) as { content: string };
  try {
    return normalizeConfig(JSON.parse(fromBase64(data.content)));
  } catch {
    throw new Error(`${t.path} exists but is not valid JSON. Fix or delete it in GitHub.`);
  }
}

/** File names already in a repo folder (e.g. frontend/public/assets/projects) - for the "pick an existing image" list. */
export async function listRepoImages(t: RepoTarget, token: string): Promise<string[]> {
  const dir = `${dirOf(t.path)}/assets/projects`;
  const res = await fetch(`${api(t, "/contents/")}${enc(dir)}?ref=${encodeURIComponent(t.branch)}`, { headers: authHeaders(token) });
  if (!res.ok) return [];
  const items = (await res.json()) as { name: string; type: string }[];
  return items.filter((i) => i.type === "file" && /\.(png|jpe?g|webp|gif|svg)$/i.test(i.name)).map((i) => `/assets/projects/${i.name}`);
}

async function gh<T>(t: RepoTarget, token: string, path: string, method: string, body?: unknown): Promise<T> {
  const res = await fetch(api(t, path), {
    method,
    headers: { ...authHeaders(token), ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401 || res.status === 403) throw new Error("GitHub refused the save. The token needs 'Contents: Read and write' on this repo.");
  if (res.status === 404) throw new Error(`GitHub could not find the repo or branch "${t.branch}". Check "Repo settings".`);
  if (res.status === 409 || res.status === 422) throw new Error("The branch changed on GitHub while saving. Press Publish again.");
  if (!res.ok) throw new Error(`GitHub error ${res.status} while saving.`);
  return (await res.json()) as T;
}

export interface UploadFile {
  publicPath: string; // e.g. /assets/projects/my-shot-ab12.webp
  base64: string;
}

/**
 * Save the config (+ any new images) as ONE commit on the branch. Returns the saved config and the commit link.
 * `loadedUpdatedAt` protects against overwriting changes made from another device/tab.
 */
export async function publishToRepo(
  t: RepoTarget,
  token: string,
  config: PortfolioConfig,
  images: UploadFile[],
  loadedUpdatedAt: string,
): Promise<{ config: PortfolioConfig; commitUrl: string }> {
  const current = await readConfigFromRepo(t, token);
  if (current.updatedAt !== loadedUpdatedAt) {
    throw new Error("The settings were changed somewhere else (another browser or device) since you opened this page. Reload the page, then redo your changes.");
  }

  const saved: PortfolioConfig = { ...config, updatedAt: new Date().toISOString() };
  const publicDir = dirOf(t.path);

  const ref = await gh<{ object: { sha: string } }>(t, token, `/git/ref/heads/${enc(t.branch)}`, "GET");
  const parent = await gh<{ tree: { sha: string } }>(t, token, `/git/commits/${ref.object.sha}`, "GET");

  const entries: { path: string; mode: string; type: string; sha: string }[] = [];
  for (const img of images) {
    const blob = await gh<{ sha: string }>(t, token, "/git/blobs", "POST", { content: img.base64, encoding: "base64" });
    entries.push({ path: `${publicDir}${img.publicPath}`, mode: "100644", type: "blob", sha: blob.sha });
  }
  const cfgBlob = await gh<{ sha: string }>(t, token, "/git/blobs", "POST", {
    content: toBase64(JSON.stringify(saved, null, 2) + "\n"),
    encoding: "base64",
  });
  entries.push({ path: t.path, mode: "100644", type: "blob", sha: cfgBlob.sha });

  const tree = await gh<{ sha: string }>(t, token, "/git/trees", "POST", { base_tree: parent.tree.sha, tree: entries });
  const commit = await gh<{ sha: string }>(t, token, "/git/commits", "POST", {
    message: images.length
      ? `Update portfolio projects (admin): config + ${images.length} image${images.length > 1 ? "s" : ""}`
      : "Update portfolio projects (admin)",
    tree: tree.sha,
    parents: [ref.object.sha],
  });
  await gh(t, token, `/git/refs/heads/${enc(t.branch)}`, "PATCH", { sha: commit.sha });

  return { config: saved, commitUrl: `https://github.com/${t.repo}/commit/${commit.sha}` };
}

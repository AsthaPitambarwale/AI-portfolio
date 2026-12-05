import { useEffect, useState } from "react";
import { API_URL, GITHUB_SYNC } from "../config";
import { curatedProjects } from "../data/projects";
import { fetchGithubProjects, normalizeUrl } from "../lib/githubProjects";
import type { Category, Project } from "../types";

/** Edits saved from /#admin for projects that don't live in the database (curated + GitHub). */
export interface Override {
  key: string;
  visible: boolean | null; // null = default behaviour, true = force show, false = force hide
  title: string;
  description: string;
  image: string;
  categories: Category[];
}

interface ApiProject {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  categories: Category[];
  demoLink: string;
  codeLink: string;
  featured: boolean;
}

async function getJson<T>(path: string, fallback: T): Promise<T> {
  if (!API_URL) return fallback;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`${API_URL}${path}`, { signal: ctrl.signal });
    return res.ok ? ((await res.json()) as T) : fallback;
  } catch {
    return fallback; // backend asleep/offline: the portfolio still works
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchFormProjects(): Promise<Project[]> {
  const rows = await getJson<ApiProject[]>("/projects", []);
  return rows.map((p) => ({
    id: `form-${p.id}`,
    title: p.title,
    description: p.description,
    image: p.image,
    tags: p.tags,
    demoLink: p.demoLink,
    codeLink: p.codeLink,
    categories: p.categories.length ? p.categories : ["Full Stack"],
    source: "form" as const,
    featured: p.featured,
  }));
}

export const fetchOverrides = () => getJson<Override[]>("/projects/overrides", []);

export const projectKey = (p: Project) => normalizeUrl(p.codeLink) || p.id.toLowerCase();

/** Is this project shown on the public portfolio? */
export function isVisible(p: Project, o?: Override): boolean {
  if (o && o.visible !== null && o.visible !== undefined) return o.visible; // your explicit choice always wins
  if (p.source === "github") return GITHUB_SYNC.mode === "all" || !!p.autoShow;
  return true; // curated + form projects are shown unless you hide them
}

export function applyOverride(p: Project, o?: Override): Project {
  if (!o) return p;
  return {
    ...p,
    title: o.title || p.title,
    description: o.description || p.description,
    image: o.image || p.image,
    categories: o.categories?.length ? o.categories : p.categories,
  };
}

// AI/ML first, then Full Stack, then Frontend, then Backend
const RANK: Record<Category, number> = { "AI/ML": 0, "Full Stack": 1, Frontend: 2, Backend: 3 };
const SOURCE_ORDER: Record<Project["source"], number> = { form: 0, github: 1, curated: 2 };

const rankOf = (p: Project) => Math.min(...p.categories.map((c) => RANK[c]), 9);

export function sortProjects(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    const r = rankOf(a) - rankOf(b);
    if (r) return r;
    const f = Number(!!b.featured) - Number(!!a.featured);
    if (f) return f;
    const s = SOURCE_ORDER[a.source] - SOURCE_ORDER[b.source];
    if (s) return s;
    return (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "");
  });
}

/** Same repo in two sources -> the first group wins. */
export function dedupe(...groups: Project[][]): Project[] {
  const seen = new Set<string>();
  const out: Project[] = [];
  for (const g of groups) {
    for (const p of g) {
      const key = projectKey(p);
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(p);
    }
  }
  return out;
}

/** Public list: dedupe -> apply admin edits -> drop hidden / unapproved -> sort. */
export function buildPublicProjects(all: Project[], overrides: Override[]): Project[] {
  const map = new Map(overrides.map((o) => [normalizeUrl(o.key), o]));
  return sortProjects(
    all
      .map((p) => ({ p, o: map.get(projectKey(p)) }))
      .filter(({ p, o }) => isVisible(p, o))
      .map(({ p, o }) => applyOverride(p, o)),
  );
}

/** Everything (visible or not), used by the admin page. */
export async function loadEverything() {
  const [form, github, overrides] = await Promise.all([
    fetchFormProjects(),
    fetchGithubProjects({ forAdmin: true }),
    fetchOverrides(),
  ]);
  return { all: dedupe(form, curatedProjects, github), overrides };
}

/**
 * Projects shown on the site = form-added + curated + GitHub, filtered by YOUR selection from /#admin.
 * The curated list renders immediately; the rest streams in.
 */
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => buildPublicProjects(curatedProjects, []));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchFormProjects(), fetchGithubProjects(), fetchOverrides()]).then(([form, github, overrides]) => {
      if (cancelled) return;
      setProjects(buildPublicProjects(dedupe(form, curatedProjects, github), overrides));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { projects, loading };
}

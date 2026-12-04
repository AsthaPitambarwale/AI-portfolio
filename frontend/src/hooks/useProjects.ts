import { useEffect, useState } from "react";
import { API_URL } from "../config";
import { curatedProjects } from "../data/projects";
import { fetchGithubProjects, normalizeUrl } from "../lib/githubProjects";
import type { Category, Project } from "../types";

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

export async function fetchFormProjects(): Promise<Project[]> {
  if (!API_URL) return [];
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`${API_URL}/projects`, { signal: ctrl.signal });
    if (!res.ok) return [];
    const rows = (await res.json()) as ApiProject[];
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
  } catch {
    return []; // backend asleep/offline: portfolio still works
  } finally {
    clearTimeout(timer);
  }
}

// AI/ML first, then Full Stack, then Frontend, then Backend
const RANK: Record<Category, number> = { "AI/ML": 0, "Full Stack": 1, Frontend: 2, Backend: 3 };
const SOURCE_ORDER: Record<Project["source"], number> = { form: 0, github: 1, curated: 2 };

function rankOf(p: Project): number {
  return Math.min(...p.categories.map((c) => RANK[c]), 9);
}

export function sortProjects(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    const r = rankOf(a) - rankOf(b);
    if (r) return r;
    const f = Number(!!b.featured) - Number(!!a.featured);
    if (f) return f;
    const s = SOURCE_ORDER[a.source] - SOURCE_ORDER[b.source];
    if (s) return s;
    return (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""); // newest GitHub activity first
  });
}

function merge(...groups: Project[][]): Project[] {
  const seen = new Set<string>();
  const out: Project[] = [];
  for (const g of groups) {
    for (const p of g) {
      const key = normalizeUrl(p.codeLink) || p.id;
      if (seen.has(key)) continue; // same repo in two sources -> first source wins
      seen.add(key);
      out.push(p);
    }
  }
  return sortProjects(out);
}

/**
 * Projects = form-added (backend) + auto-synced from GitHub + hand-curated.
 * The curated list renders immediately; the others stream in when they arrive.
 */
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => sortProjects(curatedProjects));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchFormProjects(), fetchGithubProjects()]).then(([form, github]) => {
      if (cancelled) return;
      setProjects(merge(form, curatedProjects, github));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { projects, loading };
}

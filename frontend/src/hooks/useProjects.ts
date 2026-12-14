import { useEffect, useState } from "react";
import { GITHUB_SYNC } from "../config";
import { curatedProjects } from "../data/projects";
import { fetchGithubProjects, normalizeUrl } from "../lib/githubProjects";
import { fetchPublicConfig, type PortfolioConfig, type SyncSettings } from "../lib/portfolioConfig";
import type { Category, Project } from "../types";

/** Edits saved from /#admin for projects that don't live in the database (curated + GitHub). */
export interface Override {
  key: string;
  visible: boolean | null; // null = default behaviour, true = force show, false = force hide
  important: boolean | null; // true = ★ Important, null = keep original
  title: string;
  description: string;
  image: string;
  categories: Category[];
}

export const projectKey = (p: Project) => normalizeUrl(p.codeLink) || p.id.toLowerCase();

/** Is this project shown on the public portfolio? */
export function isVisible(p: Project, o?: Override, mode: SyncSettings["githubMode"] = GITHUB_SYNC.mode): boolean {
  if (o && o.visible !== null && o.visible !== undefined) return o.visible; // your explicit choice always wins
  if (p.source === "github") return mode === "all" || !!p.autoShow;
  return true; // curated + form projects are shown unless you hide them
}

export function applyOverride(p: Project, o?: Override): Project {
  if (!o) return p;
  return {
    ...p,
    title: o.title || p.title,
    description: o.description || p.description,
    image: o.image || p.image,
    important: o.important ?? p.important,
    categories: o.categories?.length ? o.categories : p.categories,
  };
}

// AI/ML first, then Full Stack, then Frontend, then Backend
const RANK: Record<Category, number> = { "AI/ML": 0, "Full Stack": 1, Frontend: 2, Backend: 3 };
const SOURCE_ORDER: Record<Project["source"], number> = { form: 0, github: 1, curated: 2 };

const rankOf = (p: Project) => Math.min(...p.categories.map((c) => RANK[c]), 9);

export function sortProjects(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    const imp = Number(!!b.important) - Number(!!a.important); // ★ important projects first
    if (imp) return imp;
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
export function buildPublicProjects(all: Project[], overrides: Override[], mode: SyncSettings["githubMode"] = GITHUB_SYNC.mode): Project[] {
  const map = new Map(overrides.map((o) => [normalizeUrl(o.key), o]));
  return sortProjects(
    all
      .map((p) => ({ p, o: map.get(projectKey(p)) }))
      .filter(({ p, o }) => isVisible(p, o, mode))
      .map(({ p, o }) => applyOverride(p, o)),
  );
}

/** Saved settings (public/portfolio-config.json) -> list form used by buildPublicProjects. */
export function overridesFromConfig(cfg: PortfolioConfig): Override[] {
  return Object.entries(cfg.overrides).map(([key, o]) => ({ key, ...o }));
}

/** Everything (visible or not), for the admin page. `force` = ask GitHub again instead of using the cache. */
export async function loadAllRaw(formProjects: Project[], settings: SyncSettings, force = false) {
  const github = await fetchGithubProjects({ forAdmin: true, enabled: settings.githubSync, username: settings.githubUsername, force });
  return dedupe(formProjects, curatedProjects, github);
}

/**
 * Projects shown on the site = added-in-admin + curated + GitHub, filtered by YOUR saved selection.
 * The curated list renders immediately; the rest streams in.
 */
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => buildPublicProjects(curatedProjects, []));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cfg = await fetchPublicConfig(); // your admin settings first (they say which GitHub user / mode to use)
      const github = await fetchGithubProjects({ enabled: cfg.settings.githubSync, username: cfg.settings.githubUsername });
      if (cancelled) return;
      setProjects(buildPublicProjects(dedupe(cfg.projects, curatedProjects, github), overridesFromConfig(cfg), cfg.settings.githubMode));
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { projects, loading };
}

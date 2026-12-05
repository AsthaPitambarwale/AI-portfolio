
import { useMemo, useState, useEffect } from "react";
import {
  ExternalLink,
  Github,
  Loader2,
  Sparkles,
  FolderCode,
  ArrowUpRight,
  Code2,
  Search,
  X,
  BrainCircuit,
  Layers3,
  SlidersHorizontal,
} from "lucide-react";

import { useProjects } from "../hooks/useProjects";
import { imageCandidates } from "../lib/projectImage";
import { iconForTag } from "../lib/techIcons";
import { Spotlight } from "./Spotlight";
import type { Category, Project } from "../types";

type Filter = "All" | Category;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "All", label: "All" },
  { key: "AI/ML", label: "AI / ML & GenAI" },
  { key: "Full Stack", label: "Full Stack" },
  { key: "Frontend", label: "Frontend" },
  { key: "Backend", label: "Backend" },
];

const BADGE: Record<Category, string> = {
  "AI/ML": "border-pink-500/30 bg-pink-500/10 text-pink-300",
  "Full Stack": "border-purple-500/30 bg-purple-500/10 text-purple-300",
  Frontend: "border-blue-500/30 bg-blue-500/10 text-blue-300",
  Backend: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};

const BADGE_LABEL: Record<Category, string> = {
  "AI/ML": "AI / ML",
  "Full Stack": "Full Stack",
  Frontend: "Frontend",
  Backend: "Backend",
};

const hasLink = (url: string) =>
  !!url && url.trim() !== "" && url.trim() !== "#";

// --------------------------------------------------
// PROJECT IMAGE
// --------------------------------------------------

function ProjectImage({ project }: { project: Project }) {
  const candidates = imageCandidates(project);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setIndex(0);
    setLoaded(false);
  }, [project.id]);

  if (index >= candidates.length) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950">
        <span className="text-7xl font-black text-white/20">
          {project.title.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-slate-800" />
      )}

      <img
        key={candidates[index]}
        src={candidates[index]}
        alt={`${project.title} preview`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(false);
          setIndex((current) => current + 1);
        }}
        className={`h-full w-full object-cover object-top transition-all duration-700 group-hover:scale-110 ${loaded ? "opacity-100" : "opacity-0"
          }`}
      />
    </>
  );
}

// --------------------------------------------------
// PROJECT CARD
// --------------------------------------------------

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cats = [...project.categories].sort((a, b) =>
    a === "AI/ML" ? -1 : b === "AI/ML" ? 1 : 0
  );

  const technologies = project.tags.slice(0, 5);
  const isAI = project.categories.includes("AI/ML");

  return (
    <Spotlight
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-[#0c1425]/90 shadow-xl shadow-black/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${isAI
          ? "border-pink-500/20 hover:border-pink-400/50 hover:shadow-pink-950/20"
          : "border-white/[0.08] hover:border-indigo-400/40 hover:shadow-indigo-950/20"
        }`}
    >
      {/* Top accent */}
      <div
        className={`h-[2px] w-full ${isAI
            ? "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"
            : "bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500"
          }`}
      />

      {/* Image */}
      <div className="relative h-36 overflow-hidden bg-slate-900 sm:h-40 lg:h-44">
        <ProjectImage project={project} />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080d1b] via-transparent to-black/20" />

        {/* Project number */}
        <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-[10px] font-bold text-white backdrop-blur-lg">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* AI badge */}
        {isAI && (
          <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-pink-400/30 bg-pink-500/15 px-2.5 py-1.5 text-[9px] font-bold text-pink-200 backdrop-blur-lg">
            <Sparkles size={11} />
            AI FOCUS
          </div>
        )}

        {/* Categories */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
          {cats.map((category) => (
            <span
              key={category}
              className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold backdrop-blur-lg ${BADGE[category]}`}
            >
              {BADGE_LABEL[category]}
            </span>
          ))}
        </div>

        {/* Hover icon */}
        <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-white backdrop-blur-lg transition-all duration-300 group-hover:rotate-6 group-hover:border-indigo-400/50 group-hover:text-indigo-300">
          <FolderCode size={17} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex-1">
          <h3 className="text-base font-bold leading-snug text-white transition-colors group-hover:text-indigo-300 sm:text-lg">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-relaxed text-slate-400 sm:text-sm">
            {project.description ||
              "Explore this project and its implementation."}
          </p>

          {/* Technology tags */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {technologies.map((tag) => {
              const Icon = iconForTag(tag);

              return (
                <div
                  key={tag}
                  title={tag}
                  className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.035] px-2 py-1.5 text-slate-300 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/10"
                >
                  {Icon && <Icon className="text-sm text-indigo-300" />}
                  <span className="text-[9px] font-medium">{tag}</span>
                </div>
              );
            })}

            {project.tags.length > 5 && (
              <span className="text-[10px] text-slate-500">
                +{project.tags.length - 5}
              </span>
            )}
          </div>
        </div>

        <div className="my-4 h-px bg-gradient-to-r from-white/10 via-white/[0.04] to-transparent" />

        {/* Actions */}
        <div className="flex items-center gap-2">
          {hasLink(project.demoLink) && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-950/30 transition-all hover:brightness-110 active:scale-95"
            >
              <ExternalLink size={14} />
              Live Demo
              <ArrowUpRight size={13} />
            </a>
          )}

          {hasLink(project.codeLink) && (
            <a
              href={project.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code`}
              className="flex h-9 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-indigo-400/50 hover:bg-indigo-500/10 hover:text-white"
            >
              <Github size={16} />
            </a>
          )}

          {!hasLink(project.demoLink) &&
            !hasLink(project.codeLink) && (
              <span className="text-xs text-slate-500">
                Links coming soon
              </span>
            )}
        </div>
      </div>
    </Spotlight>
  );
}

// --------------------------------------------------
// MAIN PROJECTS SECTION
// --------------------------------------------------

export const MyProjects = () => {
  const { projects, loading } = useProjects();

  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState("");

  // Dynamic category filters
  const visibleFilters = useMemo(
    () =>
      FILTERS.filter(
        (item) =>
          item.key === "All" ||
          projects.some((project) =>
            project.categories.includes(item.key as Category)
          )
      ),
    [projects]
  );

  // Search + category filtering
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        filter === "All" || project.categories.includes(filter);

      const searchableText = [
        project.title,
        project.description || "",
        ...project.tags,
        ...project.categories,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        (!query || searchableText.includes(query))
      );
    });
  }, [projects, filter, search]);

  const displayedProjects = showAll
    ? filtered
    : filtered.slice(0, 6);

  const aiCount = projects.filter((project) =>
    project.categories.includes("AI/ML")
  ).length;

  const categoryCount = new Set(
    projects.flatMap((project) => project.categories)
  ).size;

  const resetFilters = () => {
    setFilter("All");
    setSearch("");
    setShowAll(false);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#070b17] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-indigo-600/[0.10] blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-purple-600/[0.09] blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.035] blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/[0.08] px-3.5 py-1.5">
            <Sparkles size={13} className="text-indigo-400" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-300">
              Portfolio Showcase
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Turning Ideas Into{" "}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Reality
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-slate-400 sm:text-sm">
            Explore my work across Artificial Intelligence, Machine
            Learning, and modern web development. Every project
            represents an idea transformed into a working solution.
          </p>

          {/* Stats */}
          <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2 py-3 sm:p-4">
              <FolderCode className="mx-auto mb-2 text-indigo-400" size={19} />
              <p className="text-xl font-extrabold text-white">
                {projects.length}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-500 sm:text-[10px]">
                Projects
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2 py-3 sm:p-4">
              <BrainCircuit className="mx-auto mb-2 text-pink-400" size={19} />
              <p className="text-xl font-extrabold text-white">
                {aiCount}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-500 sm:text-[10px]">
                AI / ML
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2 py-3 sm:p-4">
              <Layers3 className="mx-auto mb-2 text-cyan-400" size={19} />
              <p className="text-xl font-extrabold text-white">
                {categoryCount}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-500 sm:text-[10px]">
                Categories
              </p>
            </div>
          </div>
        </div>

        {/* FILTER + SEARCH */}
        <div className="mb-7 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3 sm:p-4">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-base font-bold text-white">
                <SlidersHorizontal size={16} className="text-indigo-400" />
                Explore Projects
              </h3>
              <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                Search and filter my work
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:max-w-xs">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setShowAll(false);
                }}
                placeholder="Search projects or technologies..."
                aria-label="Search projects"
                className="w-full rounded-xl border border-white/10 bg-[#080e1d] py-2.5 pl-9 pr-9 text-xs text-white outline-none transition-all placeholder:text-slate-600 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/10"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Category chips */}
          <div className="flex flex-wrap gap-2">
            {visibleFilters.map(({ key, label }) => {
              const active = filter === key;

              return (
                <button
                  key={key}
                  onClick={() => {
                    setFilter(key);
                    setShowAll(false);
                  }}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-2 text-[10px] font-semibold transition-all duration-300 sm:text-xs ${active
                      ? "border-indigo-500/40 bg-indigo-600 text-white shadow-lg shadow-indigo-950/30"
                      : "border-white/[0.07] bg-white/[0.025] text-slate-400 hover:border-indigo-400/30 hover:bg-indigo-500/10 hover:text-white"
                    }`}
                >
                  {label}
                  {key === "All" && (
                    <span className="ml-1.5 opacity-70">
                      {projects.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* RESULT INFO */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-[11px] text-slate-500 sm:text-xs">
            Showing{" "}
            <span className="font-semibold text-indigo-300">
              {filtered.length}
            </span>{" "}
            matching projects
          </p>

          {(search || filter !== "All") && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-[10px] font-medium text-indigo-400 transition hover:text-white"
            >
              <X size={12} />
              Clear filters
            </button>
          )}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="mb-3 h-7 w-7 animate-spin text-indigo-400" />
            <p className="text-xs text-slate-400">
              Loading your projects...
            </p>
          </div>
        )}

        {/* PROJECT GRID */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {displayedProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-5 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10">
              <Search size={24} className="text-indigo-400" />
            </div>

            <h3 className="text-base font-bold text-white">
              No projects found
            </h3>

            <p className="mt-2 text-xs text-slate-500">
              Try another keyword or choose a different category.
            </p>

            <button
              onClick={resetFilters}
              className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
            >
              Reset Search
            </button>
          </div>
        )}

        {/* VIEW MORE */}
        {!loading && filtered.length > 6 && (
          <div className="mt-9 flex flex-col items-center">
            <button
              onClick={() => setShowAll((previous) => !previous)}
              className="group flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/[0.08] px-6 py-3 text-xs font-semibold text-indigo-300 shadow-lg shadow-indigo-950/20 transition-all duration-300 hover:border-indigo-400/60 hover:bg-indigo-500/15 hover:text-white active:scale-95"
            >
              {showAll
                ? "Show Less"
                : `View More Projects (${filtered.length - 6} more)`}

              <ArrowUpRight
                size={15}
                className={`transition-transform duration-300 ${showAll
                    ? "-rotate-45"
                    : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }`}
              />
            </button>

            <p className="mt-3 text-[10px] text-slate-600">
              Showing {displayedProjects.length} of {filtered.length} projects
            </p>
          </div>
        )}

        {/* FOOTER */}
        <div className="mt-14 text-center">
          <div className="mx-auto mb-4 h-px max-w-xs bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

          <p className="text-[11px] text-slate-500">
            <Sparkles size={12} className="mr-1 inline text-indigo-400" />
            Innovation begins with an idea. I build it into reality.
          </p>
        </div>
      </div>
    </section>
  );
};

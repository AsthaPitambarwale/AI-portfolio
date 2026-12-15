
import { useEffect, useMemo, useState } from "react";
import {
  ExternalLink,
  Github,
  Loader2,
  X,
  ArrowUpRight,
  Sparkles,
  Layers3,
  FolderOpen,
  Code2,
} from "lucide-react";

import { useProjects } from "../hooks/useProjects";
import { imageCandidates } from "../lib/projectImage";
import { iconForTag } from "../lib/techIcons";
import { Spotlight } from "./Spotlight";
import type { Category, Project } from "../types";

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

type Filter = "All" | "Important" | Category;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "All", label: "All Projects" },
  { key: "Important", label: "Featured" },
  { key: "AI/ML", label: "AI / ML" },
  { key: "Full Stack", label: "Full Stack" },
  { key: "Frontend", label: "Frontend" },
  { key: "Backend", label: "Backend" },
];

const BADGE: Record<Category, string> = {
  "AI/ML":
    "bg-fuchsia-500/10 text-fuchsia-700 ring-fuchsia-500/20 dark:text-fuchsia-300",
  "Full Stack":
    "bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-300",
  Frontend:
    "bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-300",
  Backend:
    "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-300",
};

const BADGE_LABEL: Record<Category, string> = {
  "AI/ML": "AI / ML",
  "Full Stack": "Full Stack",
  Frontend: "Frontend",
  Backend: "Backend",
};

const hasLink = (url?: string) =>
  !!url && url.trim() !== "" && url.trim() !== "#";

// --------------------------------------------------
// PROJECT IMAGE
// --------------------------------------------------

function ProjectImage({ project }: { project: Project }) {
  const candidates = useMemo(
    () => imageCandidates(project),
    [project]
  );

  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  if (index >= candidates.length) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center
          bg-gradient-to-br from-indigo-100 via-violet-100 to-slate-200
          dark:from-indigo-950 dark:via-purple-950 dark:to-slate-950"
      >
        <span
          className="text-7xl font-black
            text-indigo-300/60 dark:text-white/20"
        >
          {project.title.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse
            bg-slate-200 dark:bg-slate-800"
        />
      )}

      <img
        key={candidates[index]}
        src={candidates[index]}
        alt={`${project.title} project preview`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(false);
          setIndex((i) => i + 1);
        }}
        className={`absolute inset-0 w-full h-full
          object-cover object-top
          transition-all duration-700
          group-hover:scale-105
          ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}

// --------------------------------------------------
// ADVANCED PROJECT CARD
// --------------------------------------------------

function ProjectCard({ project }: { project: Project }) {
  const cats = [...project.categories].sort((a, b) =>
    a === "AI/ML" ? -1 : b === "AI/ML" ? 1 : 0
  );

  const hasDemo = hasLink(project.demoLink);
  const hasCode = hasLink(project.codeLink);

  return (
    <Spotlight
      className={`group relative flex flex-col h-full overflow-hidden
        rounded-2xl border
        bg-white dark:bg-[#111827]
        transition-all duration-300
        hover:-translate-y-1.5
        ${project.important
          ? "border-amber-400/50 dark:border-amber-400/30 hover:border-amber-500 dark:hover:border-amber-400/70 shadow-sm hover:shadow-amber-500/10"
          : "border-slate-200 dark:border-white/[0.08] hover:border-indigo-300 dark:hover:border-indigo-400/50"
        }
        shadow-sm hover:shadow-xl
        dark:shadow-black/20`}
    >
      {/* IMAGE AREA */}

      <div
        className="relative aspect-[16/10] overflow-hidden
          bg-slate-100 dark:bg-slate-900"
      >
        <ProjectImage project={project} />

        {/* IMAGE OVERLAY */}

        <div
          className="absolute inset-0
            bg-gradient-to-t
            from-black/60 via-transparent to-black/10
            opacity-70 group-hover:opacity-90
            transition-opacity duration-300"
        />

        {/* FEATURED LABEL */}

        {project.important && (
          <div
            className="absolute top-3 left-3 z-10
              inline-flex items-center gap-1.5
              px-3 py-1.5 rounded-full
              bg-amber-400 text-amber-950
              text-[10px] font-bold tracking-wide
              shadow-lg"
          >
            <Sparkles size={11} />
            FEATURED
          </div>
        )}

        {/* CATEGORY LABELS */}

        <div
          className="absolute bottom-3 left-3
            flex flex-wrap gap-1.5 z-10"
        >
          {cats.map((cat) => (
            <span
              key={cat}
              className={`px-2.5 py-1 rounded-lg
                text-[10px] font-semibold
                ring-1 backdrop-blur-md
                bg-white/90 dark:bg-slate-950/80
                ${BADGE[cat]}`}
            >
              {BADGE_LABEL[cat]}
            </span>
          ))}
        </div>

        {/* TOP RIGHT ICON */}

        <div
          className="absolute top-3 right-3
            w-9 h-9 flex items-center justify-center
            rounded-full bg-black/35 border border-white/20
            !text-white backdrop-blur-md
            group-hover:bg-indigo-600 group-hover:border-indigo-400
            transition-all duration-300"
        >
          <ArrowUpRight size={17} className="!text-white" />
        </div>
      </div>

      {/* CARD CONTENT */}

      <div className="flex flex-col flex-1 p-4 sm:p-5">

        {/* TITLE */}

        <div className="flex items-start justify-between gap-2">
          <h3
            className="text-[15px] sm:text-base
              font-bold tracking-tight leading-snug
              !text-slate-900 dark:!text-white
              line-clamp-2 min-h-[2.5rem]
              group-hover:!text-indigo-600
              dark:group-hover:!text-indigo-300
              transition-colors"
          >
            {project.title}
          </h3>

          {project.important && (
            <Sparkles
              size={16}
              className="shrink-0 text-amber-500 mt-0.5"
            />
          )}
        </div>

        {/* DESCRIPTION */}

        <p
          className="text-xs leading-relaxed
            text-slate-500 dark:text-slate-400
            mt-2 line-clamp-2 min-h-[2.5rem]"
        >
          {project.description || "Explore this project."}
        </p>

        {/* DIVIDER */}

        <div
          className="h-px w-full my-4
            bg-slate-100 dark:bg-white/[0.07]"
        />

        {/* TECHNOLOGIES */}

        <div className="flex items-center gap-1.5 mb-4">
          <Code2
            size={13}
            className="shrink-0 text-indigo-500 dark:text-indigo-400"
          />

          <span
            className="text-[10px] font-semibold
              uppercase tracking-wider
              text-slate-400 dark:text-slate-500"
          >
            Tech Stack
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => {
            const Icon = iconForTag(tag);

            return (
              <span
                key={tag}
                className="inline-flex items-center gap-1
                  px-2 py-1 rounded-md
                  text-[10px] font-medium
                  bg-slate-100 text-slate-600
                  border border-slate-200
                  dark:bg-white/[0.04]
                  dark:text-slate-300
                  dark:border-white/[0.06]"
              >
                {Icon && (
                  <Icon className="text-indigo-500 dark:text-indigo-400 text-xs" />
                )}
                {tag}
              </span>
            );
          })}

          {project.tags.length > 3 && (
            <span
              className="px-2 py-1 rounded-md
                text-[10px] font-medium
                bg-indigo-50 text-indigo-600
                dark:bg-indigo-500/10 dark:text-indigo-300"
            >
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* ACTION BUTTONS */}

        <div className="flex gap-2 mt-auto pt-5">
          {hasDemo && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center
                justify-center gap-1.5
                py-2.5 rounded-lg
                bg-indigo-600 hover:bg-indigo-500
                !text-white text-xs font-semibold
                shadow-sm shadow-indigo-500/20
                transition-all duration-200"
            >
              <ExternalLink size={13} className="!text-white" />
              Live Demo
            </a>
          )}

          {hasCode && (
            <a
              href={project.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center
                justify-center gap-1.5
                py-2.5 rounded-lg
                bg-slate-100 hover:bg-slate-200
                border border-slate-200
                text-slate-700 text-xs font-semibold
                dark:bg-white/[0.05]
                dark:hover:bg-white/[0.10]
                dark:border-white/10
                dark:text-slate-200
                transition-all duration-200"
            >
              <Github size={14} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </Spotlight>
  );
}

// --------------------------------------------------
// MAIN PROJECT SECTION
// --------------------------------------------------

export const MyProjects = () => {
  const { projects, loading } = useProjects();

  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);

  // Modal keyboard and scroll handling

  useEffect(() => {
    if (!showAll) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowAll(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showAll]);

  // Dynamic filters

  const visibleFilters = useMemo(() => {
    return FILTERS.map((f) => {
      const count =
        f.key === "All"
          ? projects.length
          : f.key === "Important"
            ? projects.filter((p) => p.important).length
            : projects.filter((p) =>
              p.categories.includes(f.key as Category)
            ).length;

      return { ...f, count };
    }).filter((f) => f.key === "All" || f.count > 0);
  }, [projects]);

  // Filter projects

  const filtered = useMemo(() => {
    if (filter === "All") return projects;

    if (filter === "Important") {
      return projects.filter((p) => p.important);
    }

    return projects.filter((p) =>
      p.categories.includes(filter)
    );
  }, [projects, filter]);

  const displayedProjects = filtered.slice(0, 6);

  // Responsive grid: 1 / 2 / 3 / 4 columns

  const gridClass =
    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-5";

  return (
    <>
      <section
        id="projects"
        className="relative overflow-hidden py-16 sm:py-20
          px-4 sm:px-6 lg:px-8
          bg-slate-50 dark:bg-[#080B16]
          text-slate-900 dark:text-white
          transition-colors duration-300"
      >
        {/* BACKGROUND LIGHT EFFECTS */}

        <div
          className="absolute top-0 left-1/4
            w-96 h-96 bg-indigo-400/10
            dark:bg-indigo-600/10
            blur-[130px] rounded-full pointer-events-none"
        />

        <div
          className="absolute bottom-0 right-0
            w-96 h-96 bg-purple-400/10
            dark:bg-purple-600/10
            blur-[130px] rounded-full pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto">

          {/* HEADER */}

          <div className="text-center max-w-3xl mx-auto mb-10">
            <div
              className="inline-flex items-center gap-2
                px-4 py-2 rounded-full mb-5
                bg-indigo-50 border border-indigo-100
                text-indigo-700
                dark:bg-indigo-500/10
                dark:border-indigo-400/20
                dark:text-indigo-300
                text-xs font-semibold tracking-widest uppercase"
            >
              <Sparkles size={14} />
              My Creative Universe
            </div>

            <h2
              className="text-4xl sm:text-5xl md:text-6xl
                font-bold tracking-tight leading-tight
                !text-slate-900 dark:!text-white"
            >
              Turning Ideas Into{" "}
              <span
                className="bg-gradient-to-r
                  from-indigo-600 via-violet-600 to-fuchsia-600
                  dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400
                  bg-clip-text text-transparent"
              >
                Reality.
              </span>
            </h2>

            <p
              className="text-slate-500 dark:text-slate-400
                text-sm sm:text-base leading-relaxed
                mt-5 max-w-2xl mx-auto"
            >
              Exploring the intersection of Artificial Intelligence,
              Machine Learning and Full Stack Development.
              Here are some things I've been building.
            </p>

            {/* PROJECT STATISTICS */}

            <div
              className="flex items-center justify-center
                flex-wrap gap-5 sm:gap-10 mt-7"
            >
              <div className="flex items-center gap-2">
                <Layers3
                  size={17}
                  className="text-indigo-600 dark:text-indigo-400"
                />

                <span className="text-sm text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">
                    {projects.length}
                  </strong>{" "}
                  Projects
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Sparkles
                  size={17}
                  className="text-amber-500"
                />

                <span className="text-sm text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">
                    {projects.filter((p) => p.important).length}
                  </strong>{" "}
                  Featured
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FolderOpen
                  size={17}
                  className="text-violet-600 dark:text-violet-400"
                />

                <span className="text-sm text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">
                    {visibleFilters.length - 1}
                  </strong>{" "}
                  Categories
                </span>
              </div>
            </div>
          </div>

          {/* FILTERS */}

          <div
            className="flex items-center justify-center
              gap-2 flex-wrap mb-9"
          >
            {visibleFilters.map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
                className={`inline-flex items-center gap-2
                  px-4 py-2.5 rounded-full
                  text-xs sm:text-sm font-medium
                  border transition-all duration-300
                  ${filter === key
                    ? "bg-indigo-600 border-indigo-600 !text-white shadow-lg shadow-indigo-500/20"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 dark:bg-white/[0.03] dark:border-white/[0.08] dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/[0.08] dark:hover:border-white/20"
                  }`}
              >
                {label}

                <span
                  className={`text-[10px] px-1.5 py-0.5
                    rounded-full ${filter === key
                      ? "bg-white/20 !text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400"
                    }`}
                >
                  {count}
                </span>
              </button>
            ))}
          </div>

          {/* LOADING */}

          {loading && (
            <div
              className="flex justify-center items-center
                gap-3 text-slate-500 dark:text-slate-400
                text-sm mb-8"
            >
              <Loader2
                size={17}
                className="animate-spin text-indigo-500"
              />
              Syncing latest projects...
            </div>
          )}

          {/* PROJECT GRID */}

          {filtered.length > 0 ? (
            <div className={gridClass}>
              {displayedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>
          ) : (
            <div
              className="text-center py-16 rounded-2xl
                border border-slate-200 bg-white
                dark:border-white/10 dark:bg-white/[0.02]"
            >
              <FolderOpen
                size={35}
                className="mx-auto mb-4
                  text-slate-400 dark:text-slate-600"
              />

              <p className="text-slate-800 dark:text-slate-300 font-semibold">
                No projects found.
              </p>

              <p className="text-slate-500 text-sm mt-2">
                Try selecting another category.
              </p>
            </div>
          )}

          {/* VIEW ALL */}

          {filtered.length > 6 && (
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setShowAll(true)}
                className="group inline-flex items-center gap-3
                  px-7 py-3.5 rounded-full
                  bg-white border border-slate-200
                  hover:bg-indigo-600 hover:border-indigo-600
                  text-slate-700 hover:!text-white
                  dark:bg-white/[0.04]
                  dark:border-white/10
                  dark:text-white
                  dark:hover:bg-indigo-600
                  dark:hover:border-indigo-500
                  text-sm font-semibold
                  shadow-sm transition-all duration-300"
              >
                Explore All Projects ({filtered.length})

                <ArrowUpRight
                  size={17}
                  className="group-hover:translate-x-1
                    group-hover:-translate-y-1 transition-transform"
                />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FULL SCREEN GALLERY */}

      {showAll && (
        <div
          className="fixed inset-0 z-[100]
            bg-slate-50/95 dark:bg-[#070A13]/95
            backdrop-blur-2xl overflow-y-auto"
          onClick={() => setShowAll(false)}
        >
          <div
            className="min-h-screen max-w-7xl mx-auto
              px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div
              className="flex items-start justify-between
                gap-4 mb-8"
            >
              <div>
                <span
                  className="text-indigo-600 dark:text-indigo-400
                    text-xs tracking-[0.25em] uppercase font-semibold"
                >
                  Portfolio Collection
                </span>

                <h2
                  className="text-3xl sm:text-4xl
                    font-bold !text-slate-900 dark:!text-white mt-3"
                >
                  All Projects
                </h2>

                <p
                  className="text-slate-500 dark:text-slate-400
                    text-sm mt-2"
                >
                  Exploring, experimenting and building.
                  {" "}{filtered.length} projects.
                </p>
              </div>

              <button
                onClick={() => setShowAll(false)}
                aria-label="Close project gallery"
                className="shrink-0 w-11 h-11 rounded-full
                  flex items-center justify-center
                  bg-white border border-slate-200
                  text-slate-700 hover:bg-red-50
                  hover:border-red-200 hover:text-red-600
                  dark:bg-white/5 dark:border-white/10
                  dark:text-white dark:hover:bg-red-500/20
                  dark:hover:border-red-400/40
                  transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* ALL PROJECTS */}

            <div className={gridClass}>
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>

            <div className="text-center mt-14 pb-8">
              <p
                className="text-slate-400 dark:text-slate-600
                  text-xs tracking-widest uppercase"
              >
                End of Collection · Thanks for Exploring
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
import { useMemo, useState } from "react";
import { ExternalLink, Github, Loader2 } from "lucide-react";
import { useProjects } from "../hooks/useProjects";
import { imageCandidates } from "../lib/projectImage";
import { iconForTag } from "../lib/techIcons";
import { Spotlight } from "./Spotlight";
import type { Category, Project } from "../types";

// "AI/ML" first - it is the main focus now
type Filter = "All" | "Important" | Category;
const FILTERS: { key: Filter; label: string }[] = [
  { key: "All", label: "All" },
  { key: "Important", label: "★ Important" },
  { key: "AI/ML", label: "AI / ML & GenAI" },
  { key: "Full Stack", label: "Full Stack" },
  { key: "Frontend", label: "Frontend" },
  { key: "Backend", label: "Backend" },
];

const BADGE: Record<Category, string> = {
  "AI/ML": "bg-pink-600/20 text-pink-300 border border-pink-500/30",
  "Full Stack": "bg-purple-600/20 text-purple-400 border border-purple-500/30",
  Frontend: "bg-blue-600/20 text-blue-400 border border-blue-500/30",
  Backend: "bg-green-600/20 text-green-400 border border-green-500/30",
};
const BADGE_LABEL: Record<Category, string> = {
  "AI/ML": "AI / ML",
  "Full Stack": "Full Stack",
  Frontend: "Frontend",
  Backend: "Backend",
};

const hasLink = (url: string) => !!url && url.trim() !== "#";

function ProjectImage({ project }: { project: Project }) {
  // Try: your own screenshot -> live-website screenshot -> GitHub card -> letter placeholder
  const candidates = imageCandidates(project);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  if (index >= candidates.length) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-purple-700/40 via-indigo-700/30 to-slate-900 flex items-center justify-center text-5xl font-bold text-white/70">
        {project.title.charAt(0).toUpperCase()}
      </div>
    );
  }
  return (
    <>
      {!loaded && <div className="absolute inset-0 bg-slate-800 animate-pulse" />}
      <img
        key={candidates[index]}
        src={candidates[index]}
        alt={project.title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(false);
          setIndex((i) => i + 1);
        }}
        className={`relative w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-110 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const cats = [...project.categories].sort((a, b) => (a === "AI/ML" ? -1 : b === "AI/ML" ? 1 : 0));
  return (
    <Spotlight
      className={`bg-slate-950/70 backdrop-blur-lg rounded-2xl border transition-all duration-300 group flex flex-col justify-between h-full hover:-translate-y-2 hover:shadow-2xl ${
        project.important
          ? "border-amber-400/60 shadow-[0_0_30px_rgba(251,191,36,0.18)] hover:border-amber-400"
          : "border-slate-800 hover:border-indigo-500/50"
      }`}
    >
      <div className="p-5">
        {/* Badges + Tech Icons */}
        <div className="flex items-start justify-between mb-4 gap-3">
          <div className="flex flex-wrap gap-1.5">
            {cats.map((c) => (
              <span key={c} className={`text-[10px] sm:text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap ${BADGE[c]}`}>
                {BADGE_LABEL[c]}
              </span>
            ))}
          </div>

          <div className="flex items-center flex-wrap justify-end gap-1.5 sm:gap-2">
            {project.tags.slice(0, 6).map((tag) => {
              const Icon = iconForTag(tag);
              return Icon ? (
                <Icon key={tag} className="text-indigo-400 text-lg sm:text-xl md:text-2xl shrink-0 transition-transform hover:scale-110" />
              ) : null;
            })}
          </div>
        </div>

        <h3 className="font-semibold text-lg text-white group-hover:text-indigo-400 transition-colors">
          {project.title}
        </h3>
        {project.description && (
          <p className="text-slate-400 text-sm mt-2 line-clamp-2">{project.description}</p>
        )}
      </div>

      {/* Image Section */}
      <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden rounded-b-2xl">
        <ProjectImage project={project} />

        {/* Special tag for projects you marked as important in /#admin */}
        {project.important && (
          <span
            className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold shadow-lg"
            style={{ background: "linear-gradient(90deg,#fbbf24,#f97316)", color: "#1c1917" }}
          >
            ★ Important
          </span>
        )}

        <div className="absolute inset-0 bg-black/70 flex flex-col sm:flex-row items-center justify-center gap-3 p-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
          {hasLink(project.demoLink) && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs sm:text-sm bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              Live
            </a>
          )}
          {hasLink(project.codeLink) && (
            <a
              href={project.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs sm:text-sm border border-white text-white rounded-lg flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          )}
        </div>
      </div>
    </Spotlight>
  );
}

export const MyProjects = () => {
  const { projects, loading } = useProjects();
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);

  // Only show filter chips that have projects, so a new category never looks empty
  const visibleFilters = useMemo(
    () =>
      FILTERS.filter(
        (f) =>
          f.key === "All" ||
          (f.key === "Important" ? projects.some((p) => p.important) : projects.some((p) => p.categories.includes(f.key as Category))),
      ),
    [projects],
  );

  const filtered =
    filter === "All"
      ? projects
      : filter === "Important"
        ? projects.filter((p) => p.important)
        : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        {/* Heading + Filter */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-indigo-400 mb-3">Selected work</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              My Projects
            </span>
          </h2>

          <div className="flex justify-center gap-3 flex-wrap">
            {visibleFilters.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  filter === key ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {loading && (
            <p className="mt-4 text-xs text-slate-500 inline-flex items-center gap-2">
              <Loader2 className="w-3 h-3 animate-spin" /> Syncing latest projects…
            </p>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {filtered.slice(0, 6).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* View All */}
        {filtered.length > 6 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium rounded-full hover:opacity-90 transition-all shadow-lg shadow-indigo-900/30"
            >
              View All Projects ({filtered.length})
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showAll && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold">All Projects</h2>
              <button onClick={() => setShowAll(false)} className="border border-slate-700 px-4 py-2 rounded-lg hover:border-indigo-500 hover:text-indigo-400 transition-colors">
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

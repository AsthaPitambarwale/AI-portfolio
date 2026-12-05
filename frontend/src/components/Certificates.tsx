
import { useEffect, useState } from "react";
import {
  Award,
  Download,
  Eye,
  X,
  Sparkles,
  FileBadge,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { Spotlight } from "./Spotlight";

type Group = "AI & Data" | "Web Development" | "Career & Other";

interface Certificate {
  title: string;
  organisation: string;
  file: string;
  gradient: string;
  group: Group;
  available: boolean;
}

const certificates: Certificate[] = [
  {
    title: "AI Agent Architecture",
    organisation: "IBM",
    file: "cert5",
    gradient: "from-green-400 to-emerald-600",
    group: "AI & Data",
    available: false,
  },
  {
    title: "Web Developement Intership",
    organisation: "CGPI SOFTWARE PRIVATE LIMITED PUNE",
    file: "cert11",
    gradient: "from-cyan-400 to-blue-600",
    group: "Web Development",
    available: true,
  },
  {
    title: "Fundamentals of Python",
    organisation: "Infosys",
    file: "cert1",
    gradient: "from-yellow-400 to-orange-500",
    group: "AI & Data",
    available: true,
  },
  {
    title: "Big Data Analytics : Fundamentals",
    organisation: "NPTEL",
    file: "cert3",
    gradient: "from-red-500 to-purple-700",
    group: "AI & Data",
    available: true,
  },
  {
    title: "Quantuam Computing",
    organisation: "NPTEL",
    file: "cert9",
    gradient: "from-cyan-400 to-blue-600",
    group: "Career & Other",
    available: true,
  },
  {
    title: "FullStack Development",
    organisation: "CodeAlpha",
    file: "cert4",
    gradient: "from-red-500 to-purple-700",
    group: "Web Development",
    available: true,
  },
  {
    title: "FullStack Web Development",
    organisation: "Edureka",
    file: "cert6",
    gradient: "from-pink-500 to-rose-600",
    group: "Web Development",
    available: true,
  },
  {
    title: "Guide Campus Interviews",
    organisation: "NPTEL",
    file: "cert3",
    gradient: "from-purple-500 to-indigo-600",
    group: "Career & Other",
    available: true,
  },
  {
    title: "HTML, CSS & JavaScript",
    organisation: "Hunorho",
    file: "cert2",
    gradient: "from-cyan-400 to-blue-600",
    group: "Web Development",
    available: true,
  },
  {
    title: "Aptitude Test",
    organisation: "CipherByte Technologies",
    file: "cert7",
    gradient: "from-indigo-500 to-blue-700",
    group: "Career & Other",
    available: true,
  },
  {
    title: "IOT-4U Webinar Certificate",
    organisation: "College Webinar",
    file: "cert8",
    gradient: "from-amber-400 to-orange-600",
    group: "Career & Other",
    available: true,
  },
];

const FILTERS: ("All" | Group)[] = [
  "All",
  "AI & Data",
  "Web Development",
  "Career & Other",
];

const pdfUrl = (c: Certificate) =>
  `/assets/certificates/${c.file}.pdf`;

export const Certificates = () => {
  const [filter, setFilter] = useState<"All" | Group>("All");
  const [preview, setPreview] = useState<Certificate | null>(null);

  const [showAll, setShowAll] = useState(false);
  const list =
    filter === "All"
      ? certificates
      : certificates.filter((c) => c.group === filter);

  const visibleCertificates = showAll ? list : list.slice(0, 6);

  const availableCount = certificates.filter(
    (c) => c.available
  ).length;

  // Close preview with Escape and lock background scrolling
  useEffect(() => {
    if (!preview) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };

    const previousOverflow = document.body.style.overflow;

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [preview]);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-[#070b17] px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Header */}
        <div className="mx-auto mb-9 max-w-xl text-center">

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5">
            <Sparkles className="h-3 w-3 text-indigo-400" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-300">
              My Achievements
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Certificates &
            <span className="mt-1 block bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-slate-400 sm:text-sm">
            A collection of certifications, technical skills, and
            achievements earned throughout my learning journey.
            Always learning, building, and growing.
          </p>

          {/* Compact Stats */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">

            <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
              <Award className="h-4 w-4 text-indigo-400" />
              <div className="text-left">
                <p className="text-base font-bold text-white">
                  {certificates.length}
                </p>
                <p className="text-[9px] uppercase tracking-wider text-slate-500">
                  Certificates
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
              <FileBadge className="h-4 w-4 text-emerald-400" />
              <div className="text-left">
                <p className="text-base font-bold text-white">
                  {availableCount}
                </p>
                <p className="text-[9px] uppercase tracking-wider text-slate-500">
                  Available PDFs
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
              <ShieldCheck className="h-4 w-4 text-purple-400" />
              <div className="text-left">
                <p className="text-base font-bold text-white">
                  {FILTERS.length - 1}
                </p>
                <p className="text-[9px] uppercase tracking-wider text-slate-500">
                  Categories
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Filters */}
        <div className="mb-7 flex flex-col items-center justify-between gap-3 sm:flex-row">

          <div className="text-center sm:text-left">
            <h3 className="text-base font-bold text-white">
              My Credentials
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Explore my learning milestones
            </p>
          </div>

          <div className="flex max-w-full flex-wrap justify-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-1">
            {FILTERS.map((f) => {
              const active = filter === f;

              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-2 text-[10px] font-semibold transition-all duration-300 sm:text-xs ${active
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                    }`}
                >
                  {f}
                  {f === "All" && (
                    <span className="ml-1.5 opacity-70">
                      {certificates.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleCertificates.map((cert, index) => (
            <Spotlight
              key={`${cert.title}-${cert.file}`}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#101729]/80 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-[0_12px_35px_-15px_rgba(99,102,241,0.25)]"
            >
              {/* Gradient top border */}
              <div
                className={`h-1 w-full bg-gradient-to-r ${cert.gradient}`}
              />

              <div className="flex flex-1 flex-col p-4">

                {/* Icon and category */}
                <div className="mb-4 flex items-start justify-between">

                  <div
                    className={`relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${cert.gradient} shadow-md transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Award className="h-5 w-5 text-white" />
                  </div>

                  <span className="rounded-full border border-white/[0.07] bg-white/[0.04] px-2 py-1 text-[8px] font-semibold uppercase tracking-wider text-slate-400">
                    {cert.group}
                  </span>

                </div>

                {/* Certificate details */}
                <div className="mb-4 flex-1">

                  <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-indigo-400">
                    {String(index + 1).padStart(2, "0")} / CERTIFICATE
                  </p>

                  <h3 className="text-sm font-bold leading-snug text-white transition-colors duration-300 group-hover:text-indigo-300">
                    {cert.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {cert.organisation}
                  </p>

                </div>

                {/* Availability Status */}
                <div className="mb-3 flex items-center gap-1.5">

                  {cert.available ? (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_rgba(52,211,153,0.7)]" />
                      <span className="text-[9px] font-medium text-emerald-400">
                        Certificate available
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      <span className="text-[9px] font-medium text-amber-400">
                        PDF coming soon
                      </span>
                    </>
                  )}

                </div>

                {/* Actions */}
                {cert.available ? (
                  <div className="flex gap-2">

                    <button
                      onClick={() => setPreview(cert)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r ${cert.gradient} py-2 text-[11px] font-semibold text-white shadow-md transition-all duration-300 hover:brightness-110 active:scale-95`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </button>

                    <a
                      href={pdfUrl(cert)}
                      download={`${cert.file}.pdf`}
                      aria-label={`Download ${cert.title} certificate`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-indigo-400/50 hover:bg-indigo-500/10 hover:text-indigo-300"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </a>

                  </div>
                ) : (
                  <div className="flex items-center justify-center rounded-lg border border-dashed border-white/10 bg-white/[0.02] py-2 text-[10px] text-slate-500">
                    <FileBadge className="mr-1.5 h-3.5 w-3.5" />
                    Certificate upload pending
                  </div>
                )}

              </div>
            </Spotlight>
          ))}
        </div>
        {list.length > 6 && (
          <div className="mt-7 flex justify-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-5 py-2.5 text-xs font-semibold text-indigo-300 transition-all duration-300 hover:border-indigo-400/60 hover:bg-indigo-500/20 hover:text-white"
            >
              {showAll ? "Show Less" : `View More (${list.length - 6})`}
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="mt-9 text-center">
          <div className="mx-auto mb-3 h-px max-w-xs bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

          <p className="text-[11px] text-slate-500">
            <Sparkles className="mr-1 inline h-3 w-3 text-indigo-400" />
            Every certificate represents another step forward.
          </p>
        </div>

      </div>

      {/* PDF Preview Modal */}
      {preview && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030712]/90 p-3 backdrop-blur-xl sm:p-5"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.title} certificate preview`}
        >
          <div
            className="flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/10 bg-[#101729] shadow-2xl shadow-black/50"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] px-3 py-3 sm:px-4">

              <div className="flex min-w-0 items-center gap-2.5">

                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${preview.gradient}`}
                >
                  <Award className="h-4 w-4 text-white" />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-xs font-bold text-white sm:text-sm">
                    {preview.title}
                  </h3>
                  <p className="mt-0.5 truncate text-[10px] text-slate-400">
                    {preview.organisation}
                  </p>
                </div>

              </div>

              <div className="flex shrink-0 items-center gap-1.5">

                <a
                  href={pdfUrl(preview)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-[10px] font-medium text-slate-300 transition hover:border-indigo-400/50 hover:text-white sm:inline-flex"
                >
                  <ExternalLink className="h-3 w-3" />
                  Open PDF
                </a>

                <a
                  href={pdfUrl(preview)}
                  download={`${preview.file}.pdf`}
                  aria-label="Download certificate"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-indigo-400/50 hover:text-indigo-300"
                >
                  <Download className="h-3.5 w-3.5" />
                </a>

                <button
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-red-400/40 hover:text-red-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>

              </div>
            </div>

            {/* PDF Viewer */}
            <div className="relative flex-1 bg-white">
              <iframe
                title={`${preview.title} PDF`}
                src={pdfUrl(preview)}
                className="h-full w-full border-0"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#101729] px-4 py-2.5">

              <p className="text-[9px] text-slate-500">
                {preview.organisation} · {preview.group}
              </p>

              <span className="flex items-center gap-1 text-[9px] text-slate-400">
                <ShieldCheck className="h-3 w-3" />
                Certificate preview
              </span>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};


import { useEffect, useState } from "react";
import { Award, Download, Eye, X, Sparkles } from "lucide-react";
import { Spotlight } from "./Spotlight";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type Group = "AI & Data" | "Web Development" | "Career & Other";

interface Certificate {
  title: string;
  organisation: string;
  file: string;
  gradient: string;
  group: Group;
  available: boolean;
}

// --------------------------------------------------
// CERTIFICATES
// --------------------------------------------------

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
    title: "Fundamentals of Python",
    organisation: "Infosys",
    file: "cert1",
    gradient: "from-yellow-400 to-orange-500",
    group: "AI & Data",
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
    title: "HTML, CSS & JavaScript",
    organisation: "Hunorho",
    file: "cert2",
    gradient: "from-cyan-400 to-blue-600",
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

// --------------------------------------------------
// FILTERS
// --------------------------------------------------

const FILTERS: ("All" | Group)[] = [
  "All",
  "AI & Data",
  "Web Development",
  "Career & Other",
];

// --------------------------------------------------
// PDF URL
// --------------------------------------------------

const pdfUrl = (c: Certificate) =>
  `/assets/certificates/${c.file}.pdf`;

// --------------------------------------------------
// CERTIFICATES COMPONENT
// --------------------------------------------------

export const Certificates = () => {
  const [filter, setFilter] = useState<"All" | Group>("All");
  const [preview, setPreview] = useState<Certificate | null>(null);

  const list =
    filter === "All"
      ? certificates
      : certificates.filter((c) => c.group === filter);

  // --------------------------------------------------
  // MODAL KEYBOARD & SCROLL HANDLING
  // --------------------------------------------------

  useEffect(() => {
    if (!preview) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreview(null);
      }
    };

    window.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [preview]);

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section
      id="certificates"
      className="relative overflow-hidden
        py-20 sm:py-24
        px-4 sm:px-6 lg:px-8
        bg-slate-50 dark:bg-slate-950
        text-slate-900 dark:text-white
        transition-colors duration-300"
    >

      {/* BACKGROUND EFFECTS */}

      <div
        className="absolute top-0 left-1/4
          w-80 h-80 rounded-full
          bg-purple-300/20 dark:bg-purple-600/10
          blur-[120px] pointer-events-none"
      />

      <div
        className="absolute bottom-0 right-0
          w-80 h-80 rounded-full
          bg-indigo-300/20 dark:bg-indigo-600/10
          blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto">

        {/* --------------------------------------------------
            HEADING
        -------------------------------------------------- */}

        <div className="text-center mb-12">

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
            <Award size={14} />
            Credentials
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl
              font-bold mb-4 leading-tight"
          >
            <span
              className="bg-gradient-to-r
                from-purple-600 via-indigo-600 to-fuchsia-600
                dark:from-purple-400 dark:via-indigo-400 dark:to-fuchsia-400
                bg-clip-text text-transparent"
            >
              Certificates &amp; Achievements
            </span>
          </h2>

          <p
            className="text-slate-500 dark:text-slate-400
              text-sm sm:text-base"
          >
            {certificates.length} certificates from IBM, Infosys,
            NPTEL, Edureka and more.
          </p>

        </div>

        {/* --------------------------------------------------
            FILTER BUTTONS
        -------------------------------------------------- */}

        <div className="flex justify-center gap-2 flex-wrap mb-10">

          {FILTERS.map((f) => (

            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`px-4 py-2.5 rounded-full
                text-xs sm:text-sm font-medium
                border transition-all duration-300
                ${filter === f
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 !text-white border-transparent shadow-lg shadow-indigo-500/20"
                  : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800 dark:hover:text-white dark:hover:border-indigo-500/50"
                }`}
            >
              {f}

              {filter === f && (
                <span className="ml-2 opacity-80">
                  {list.length}
                </span>
              )}

            </button>

          ))}

        </div>

        {/* --------------------------------------------------
            CERTIFICATE GRID
        -------------------------------------------------- */}

        <div
          key={filter}
          className="grid grid-cols-1 sm:grid-cols-2
            lg:grid-cols-4 gap-5"
        >

          {list.map((cert) => (

            <Spotlight
              key={cert.file}
              className="group flex flex-col
                rounded-2xl overflow-hidden
                border border-slate-200
                bg-white shadow-sm
                hover:border-indigo-300
                hover:-translate-y-1.5
                hover:shadow-xl hover:shadow-indigo-500/10
                transition-all duration-300
                dark:border-slate-800
                dark:bg-slate-900/70
                dark:hover:border-indigo-500/50
                dark:hover:shadow-indigo-900/20
                backdrop-blur-md"
            >

              {/* ACCENT BAR */}

              <div
                className={`h-1.5 bg-gradient-to-r ${cert.gradient}`}
              />

              <div className="p-5 flex flex-col flex-1">

                {/* ICON & CATEGORY */}

                <div className="flex items-start justify-between mb-5">

                  <span
                    className={`w-12 h-12 rounded-xl
                      bg-gradient-to-br ${cert.gradient}
                      flex items-center justify-center shadow-lg
                      group-hover:scale-110
                      transition-transform duration-300`}
                  >
                    <Award className="w-6 h-6 text-white" />
                  </span>

                  <span
                    className="text-[10px] uppercase
                      tracking-widest
                      text-slate-500 dark:text-slate-400
                      text-right"
                  >
                    {cert.group}
                  </span>

                </div>

                {/* CERTIFICATE NAME */}

                <h3
                  className="font-semibold
                    text-slate-900 dark:text-white
                    leading-snug
                    group-hover:text-indigo-600
                    dark:group-hover:text-indigo-400
                    transition-colors"
                >
                  {cert.title}
                </h3>

                {/* ORGANISATION */}

                <p
                  className="text-sm
                    text-slate-500 dark:text-slate-400
                    mt-1 mb-5"
                >
                  {cert.organisation}
                </p>

                {/* ACTION BUTTONS */}

                <div className="mt-auto flex gap-2">

                  {cert.available ? (
                    <>

                      {/* PREVIEW */}

                      <button
                        onClick={() => setPreview(cert)}
                        className={`flex-1 inline-flex
                          items-center justify-center gap-1.5
                          py-2.5 rounded-full
                          text-xs font-medium text-white
                          bg-gradient-to-r ${cert.gradient}
                          hover:opacity-90 hover:scale-[1.02]
                          active:scale-95
                          transition-all duration-200`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Preview
                      </button>

                      {/* DOWNLOAD */}

                      <a
                        href={pdfUrl(cert)}
                        download
                        aria-label={`Download ${cert.title} certificate`}
                        className="w-10 h-10 shrink-0
                          rounded-full
                          border border-slate-200
                          bg-slate-50
                          text-slate-500
                          hover:text-indigo-600
                          hover:border-indigo-400
                          flex items-center justify-center
                          transition-all duration-200
                          dark:border-slate-700
                          dark:bg-slate-950/50
                          dark:text-slate-400
                          dark:hover:text-indigo-400
                          dark:hover:border-indigo-500"
                      >
                        <Download className="w-4 h-4" />
                      </a>

                    </>
                  ) : (

                    <span
                      className="flex-1 text-center py-2.5
                        rounded-full text-xs
                        border border-dashed
                        border-slate-300
                        text-slate-500
                        dark:border-slate-700
                        dark:text-slate-500"
                    >
                      PDF coming soon
                    </span>

                  )}

                </div>

              </div>

            </Spotlight>

          ))}

        </div>

        {/* --------------------------------------------------
            BOTTOM DECORATION
        -------------------------------------------------- */}

        <div className="flex justify-center mt-12">

          <div
            className="flex items-center gap-2
              text-xs tracking-wider uppercase
              text-slate-400 dark:text-slate-500"
          >
            <Sparkles size={14} className="text-indigo-500" />
            Learning · Growing · Achieving
            <Sparkles size={14} className="text-purple-500" />
          </div>

        </div>

      </div>

      {/* --------------------------------------------------
          PDF PREVIEW MODAL
      -------------------------------------------------- */}

      {preview && (

        <div
          className="fixed inset-0 z-[70]
            bg-slate-950/80 backdrop-blur-md
            flex items-center justify-center p-3 sm:p-4"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.title} certificate preview`}
        >

          <div
            className="w-full max-w-4xl
              h-[85vh] rounded-2xl
              border border-slate-200
              bg-white overflow-hidden
              flex flex-col shadow-2xl
              dark:border-slate-800
              dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div
              className="flex items-center justify-between gap-3
                px-4 sm:px-5 py-3
                border-b border-slate-200
                dark:border-slate-800"
            >

              <div className="min-w-0">

                <p
                  className="font-semibold text-sm
                    text-slate-900 dark:text-white truncate"
                >
                  {preview.title}
                </p>

                <p
                  className="text-xs
                    text-slate-500 dark:text-slate-400 truncate"
                >
                  {preview.organisation}
                </p>

              </div>

              <div className="flex items-center gap-2 shrink-0">

                {/* OPEN IN NEW TAB */}

                <a
                  href={pdfUrl(preview)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-full
                    text-xs
                    border border-slate-200
                    text-slate-600
                    hover:border-indigo-400
                    hover:text-indigo-600
                    transition-colors
                    dark:border-slate-700
                    dark:text-slate-300
                    dark:hover:border-indigo-500
                    dark:hover:text-indigo-400"
                >
                  Open in new tab
                </a>

                {/* DOWNLOAD */}

                <a
                  href={pdfUrl(preview)}
                  download
                  aria-label="Download certificate"
                  className="w-8 h-8 rounded-full
                    border border-slate-200
                    text-slate-500
                    hover:text-indigo-600
                    hover:border-indigo-400
                    flex items-center justify-center
                    transition-colors
                    dark:border-slate-700
                    dark:text-slate-400
                    dark:hover:text-indigo-400
                    dark:hover:border-indigo-500"
                >
                  <Download className="w-4 h-4" />
                </a>

                {/* CLOSE */}

                <button
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full
                    border border-slate-200
                    text-slate-500
                    hover:text-red-500
                    hover:border-red-400
                    flex items-center justify-center
                    transition-colors
                    dark:border-slate-700
                    dark:text-slate-400
                    dark:hover:text-red-400
                    dark:hover:border-red-500"
                >
                  <X className="w-4 h-4" />
                </button>

              </div>

            </div>

            {/* PDF VIEWER */}

            <iframe
              title={preview.title}
              src={pdfUrl(preview)}
              className="flex-1 w-full bg-white"
            />

          </div>

        </div>

      )}

    </section>
  );
};

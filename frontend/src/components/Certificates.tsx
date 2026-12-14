import { useEffect, useState } from "react";
import { Award, Download, Eye, X } from "lucide-react";
import { Spotlight } from "./Spotlight";

type Group = "AI & Data" | "Web Development" | "Career & Other";

interface Certificate {
  title: string;
  organisation: string;
  file: string; // /assets/certificates/<file>.pdf
  gradient: string;
  group: Group;
  available: boolean; // false = the PDF isn't in public/assets/certificates yet
}

// AI-related certificates first
const certificates: Certificate[] = [
  { title: "AI Agent Architecture", organisation: "IBM", file: "cert5", gradient: "from-green-400 to-emerald-600", group: "AI & Data", available: false },
  { title: "Fundamentals of Python", organisation: "Infosys", file: "cert1", gradient: "from-yellow-400 to-orange-500", group: "AI & Data", available: true },
  { title: "FullStack Development", organisation: "CodeAlpha", file: "cert4", gradient: "from-red-500 to-purple-700", group: "Web Development", available: true },
  { title: "FullStack Web Development", organisation: "Edureka", file: "cert6", gradient: "from-pink-500 to-rose-600", group: "Web Development", available: true },
  { title: "HTML, CSS & JavaScript", organisation: "Hunorho", file: "cert2", gradient: "from-cyan-400 to-blue-600", group: "Web Development", available: true },
  { title: "Guide Campus Interviews", organisation: "NPTEL", file: "cert3", gradient: "from-purple-500 to-indigo-600", group: "Career & Other", available: true },
  { title: "Aptitude Test", organisation: "CipherByte Technologies", file: "cert7", gradient: "from-indigo-500 to-blue-700", group: "Career & Other", available: true },
  { title: "IOT-4U Webinar Certificate", organisation: "College Webinar", file: "cert8", gradient: "from-amber-400 to-orange-600", group: "Career & Other", available: true },
];

const FILTERS: ("All" | Group)[] = ["All", "AI & Data", "Web Development", "Career & Other"];
const pdfUrl = (c: Certificate) => `/assets/certificates/${c.file}.pdf`;

export const Certificates = () => {
  const [filter, setFilter] = useState<"All" | Group>("All");
  const [preview, setPreview] = useState<Certificate | null>(null);

  const list = filter === "All" ? certificates : certificates.filter((c) => c.group === filter);

  // Close the preview with Escape and lock page scroll while it is open
  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [preview]);

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] uppercase text-indigo-400 mb-3">Credentials</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Certificates &amp; Achievements
            </span>
          </h2>
          <p className="text-slate-400 text-sm">{certificates.length} certificates from IBM, Infosys, NPTEL, Edureka and more.</p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-2 flex-wrap mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm transition-all ${
                filter === f ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {list.map((cert) => (
            <Spotlight
              key={cert.file}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur-md overflow-hidden hover:border-indigo-500/50 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300"
            >
              {/* Accent bar */}
              <div className={`h-1.5 bg-gradient-to-r ${cert.gradient}`} />

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-5">
                  <span className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.gradient} flex items-center justify-center shadow-lg`}>
                    <Award className="w-6 h-6 text-white" />
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 text-right">{cert.group}</span>
                </div>

                <h3 className="font-semibold text-white leading-snug group-hover:text-indigo-400 transition-colors">{cert.title}</h3>
                <p className="text-sm text-slate-400 mt-1 mb-5">{cert.organisation}</p>

                {/* Actions */}
                <div className="mt-auto flex gap-2">
                  {cert.available ? (
                    <>
                      <button
                        onClick={() => setPreview(cert)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-medium text-white bg-gradient-to-r ${cert.gradient} hover:opacity-90 transition`}
                      >
                        <Eye className="w-3.5 h-3.5" /> Preview
                      </button>
                      <a
                        href={pdfUrl(cert)}
                        download
                        aria-label={`Download ${cert.title} certificate`}
                        className="w-9 h-9 shrink-0 rounded-full border border-slate-700 text-slate-400 hover:text-indigo-400 hover:border-indigo-500 flex items-center justify-center transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    </>
                  ) : (
                    <span className="flex-1 text-center py-2 rounded-full text-xs border border-dashed border-slate-700 text-slate-500">
                      PDF coming soon
                    </span>
                  )}
                </div>
              </div>
            </Spotlight>
          ))}
        </div>
      </div>

      {/* PDF preview modal */}
      {preview && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-label={`${preview.title} certificate preview`}
        >
          <div
            className="w-full max-w-4xl h-[85vh] rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-slate-800">
              <div className="min-w-0">
                <p className="font-semibold text-sm text-white truncate">{preview.title}</p>
                <p className="text-xs text-slate-500 truncate">{preview.organisation}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdfUrl(preview)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full text-xs border border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-indigo-400 transition-colors"
                >
                  Open in new tab
                </a>
                <button
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full border border-slate-700 text-slate-400 hover:text-indigo-400 hover:border-indigo-500 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe title={preview.title} src={pdfUrl(preview)} className="flex-1 w-full bg-white" />
          </div>
        </div>
      )}
    </section>
  );
};

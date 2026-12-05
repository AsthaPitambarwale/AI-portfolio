import { useState } from "react";
import { Brain, Briefcase, GraduationCap, Layers, Sparkles } from "lucide-react";
import { NeuralNetworkSVG } from "./animations/NeuralNetworkSVG";
import { Spotlight } from "./Spotlight";

const FOCUS = [
  {
    title: "AI / ML & GenAI",
    tag: "Primary focus",
    Icon: Brain,
    accent: "from-purple-500 to-pink-500",
    points: ["Machine Learning & Deep Learning", "NLP, LLMs & RAG", "Model serving with FastAPI"],
  },
  {
    title: "Full Stack Development",
    tag: "Second strength",
    Icon: Layers,
    accent: "from-indigo-500 to-cyan-500",
    points: ["React, Next.js & TypeScript", "Node.js, Django, Laravel & Flask", "MySQL, MongoDB & Firebase"],
  },
];

const FACTS = [
  { label: "Learning now", title: "AI / ML at C-DAC", sub: "ML · DL · NLP · GenAI · MLOps", Icon: Sparkles, now: true },
  { label: "Education", title: "B.Tech, Computer Engineering", sub: "Government College of Engineering, Jalgaon · CGPA 8.98", Icon: GraduationCap, now: false },
  { label: "Education", title: "Diploma", sub: "Government Polytechnic, Ahmednagar · 89.12%", Icon: GraduationCap, now: false },
  { label: "Experience", title: "Web Development Intern", sub: "CGPI Software Private Limited,Pune", Icon: Briefcase, now: false },
];

const PERSONAL = [
  ["Birthday", "6 April 2004"],
  ["Degree", "B.Tech in Computer"],
  ["Phone", "+91 9588431009"],
  ["Email", "asthapitambarwale@gmail.com"],
  ["Place", "Ahmednagar, Maharashtra, India"],
];

export const AboutMe = () => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-indigo-400 mb-3">About me</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-5">
            <span className="text-gradient">Where machine learning meets full stack</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-2xl mx-auto">
            I'm an aspiring AI / ML and Generative AI developer, currently training in AI &amp; Machine Learning at
            C-DAC. I pair that with hands-on full stack experience, so I can take an idea from a trained model all the
            way to a polished, deployed web product.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
          {/* Left: animated neural network */}
          <div className="lg:col-span-2 lg:sticky lg:top-28">
            <Spotlight className="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-md p-6">
              <NeuralNetworkSVG className="theme-svg w-full max-w-[420px] mx-auto drop-shadow-2xl" />
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["English", "Hindi", "Marathi"].map((l) => (
                  <span key={l} className="text-[11px] px-3 py-1 rounded-full border border-slate-800 bg-slate-950/60 text-slate-400">
                    {l}
                  </span>
                ))}
              </div>
            </Spotlight>
          </div>

          {/* Right: content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Focus areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FOCUS.map(({ title, tag, Icon, accent, points }) => (
                <Spotlight key={title} className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-md p-6 hover:border-indigo-500/50 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-slate-500">{tag}</span>
                  </div>
                  <h3 className="font-semibold text-white mb-3">{title}</h3>
                  <ul className="space-y-2">
                    {points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </Spotlight>
              ))}
            </div>

            {/* Education & experience */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FACTS.map(({ label, title, sub, Icon, now }) => (
                <div
                  key={title}
                  className={`rounded-2xl border p-5 flex gap-4 transition-colors ${
                    now ? "border-indigo-500/40 bg-indigo-500/5" : "border-slate-800 bg-slate-900/60 hover:border-indigo-500/40"
                  }`}
                >
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-indigo-400" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-2">
                      {label}
                      {now && <span className="px-1.5 py-0.5 rounded bg-green-500/15 text-green-400 normal-case tracking-normal">Now</span>}
                    </p>
                    <p className="font-medium text-sm text-white mt-1">{title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Personal details */}
            <div>
              <button
                onClick={() => setShowInfo(!showInfo)}
                aria-expanded={showInfo}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium rounded-full hover:opacity-90 transition shadow-lg shadow-indigo-900/40"
              >
                {showInfo ? "Hide personal details" : "Personal details"}
              </button>

              {showInfo && (
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 animate-fade-in">
                  {PERSONAL.map(([k, v]) => (
                    <div key={k} className="flex flex-col">
                      <dt className="text-[10px] uppercase tracking-widest text-indigo-400">{k}</dt>
                      <dd className="text-sm text-slate-300 break-words">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


import { useState } from "react";
import {
  Brain,
  Briefcase,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";

import { NeuralNetworkSVG } from "./animations/NeuralNetworkSVG";
import { Spotlight } from "./Spotlight";

// --------------------------------------------------
// FOCUS AREAS
// --------------------------------------------------

const FOCUS = [
  {
    title: "AI / ML & GenAI",
    tag: "Primary focus",
    Icon: Brain,
    accent: "from-purple-500 to-pink-500",
    points: [
      "Machine Learning & Deep Learning",
      "NLP, LLMs & RAG",
      "Model serving with FastAPI",
    ],
  },
  {
    title: "Full Stack Development",
    tag: "Second strength",
    Icon: Layers,
    accent: "from-indigo-500 to-cyan-500",
    points: [
      "React, Next.js & TypeScript",
      "Node.js, Django, Laravel & Flask",
      "MySQL, MongoDB & Firebase",
    ],
  },
];

// --------------------------------------------------
// EDUCATION & EXPERIENCE
// --------------------------------------------------

const FACTS = [
  {
    label: "Learning now",
    title: "AI / ML at C-DAC",
    sub: "ML · DL · NLP · GenAI · MLOps",
    Icon: Sparkles,
    now: true,
  },
  {
    label: "Education",
    title: "B.Tech, Computer Engineering",
    sub: "Government College of Engineering, Jalgaon · CGPA 8.98",
    Icon: GraduationCap,
    now: false,
  },
  {
    label: "Education",
    title: "Diploma",
    sub: "Government Polytechnic, Ahmednagar · 89.12%",
    Icon: GraduationCap,
    now: false,
  },
  {
    label: "Experience",
    title: "Web Development Intern",
    sub: "Vaults of Code",
    Icon: Briefcase,
    now: false,
  },
];

// --------------------------------------------------
// PERSONAL DETAILS
// --------------------------------------------------

const PERSONAL = [
  ["Birthday", "6 April 2004"],
  ["Age", "21"],
  ["Degree", "B.Tech in Computer"],
  ["Phone", "+91 9588431009"],
  ["Email", "asthapitambarwale21@gmail.com"],
  ["Place", "Ahmednagar, Maharashtra, India"],
];

// --------------------------------------------------
// ABOUT ME COMPONENT
// --------------------------------------------------

export const AboutMe = () => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden
        py-20 sm:py-24
        px-4 sm:px-6 lg:px-8
        bg-slate-50 dark:bg-slate-950
        text-slate-900 dark:text-white
        transition-colors duration-300"
    >
      {/* BACKGROUND DECORATIONS */}

      <div
        className="absolute top-0 left-0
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
            SECTION HEADING
        -------------------------------------------------- */}

        <div className="text-center mb-14">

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
            About Me
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl
              font-bold mb-5 leading-tight"
          >
            <span className="text-gradient">
              Where machine learning meets full stack
            </span>
          </h2>

          <p
            className="text-slate-600 dark:text-slate-400
              text-sm sm:text-base
              leading-relaxed max-w-2xl mx-auto"
          >
            I'm an aspiring AI / ML and Generative AI developer,
            currently training in AI &amp; Machine Learning at
            C-DAC. I pair that with hands-on full stack experience,
            so I can take an idea from a trained model all the
            way to a polished, deployed web product.
          </p>

        </div>

        {/* --------------------------------------------------
            MAIN CONTENT GRID
        -------------------------------------------------- */}

        <div
          className="grid grid-cols-1 lg:grid-cols-5
            gap-6 lg:gap-8 items-start"
        >

          {/* LEFT: NEURAL NETWORK */}

          <div className="lg:col-span-2 lg:sticky lg:top-28">

            <Spotlight
              className="rounded-3xl
                border border-slate-200
                bg-white
                shadow-sm
                p-6
                dark:border-slate-800
                dark:bg-slate-900/60
                dark:shadow-none
                backdrop-blur-md
                transition-colors duration-300"
            >

              <NeuralNetworkSVG
                className="theme-svg w-full max-w-[420px]
                  mx-auto drop-shadow-2xl"
              />

              {/* LANGUAGES */}

              <div className="mt-4 flex flex-wrap justify-center gap-2">

                {["English", "Hindi", "Marathi"].map((l) => (
                  <span
                    key={l}
                    className="text-[11px] px-3 py-1
                      rounded-full
                      border border-slate-200
                      bg-slate-50
                      text-slate-600
                      dark:border-slate-800
                      dark:bg-slate-950/60
                      dark:text-slate-400
                      transition-colors"
                  >
                    {l}
                  </span>
                ))}

              </div>

            </Spotlight>

          </div>

          {/* RIGHT: CONTENT */}

          <div className="lg:col-span-3 space-y-6">

            {/* --------------------------------------------------
                FOCUS AREAS
            -------------------------------------------------- */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {FOCUS.map(
                ({ title, tag, Icon, accent, points }) => (

                  <Spotlight
                    key={title}
                    className="rounded-2xl
                      border border-slate-200
                      bg-white
                      shadow-sm
                      p-6
                      hover:border-indigo-300
                      hover:shadow-xl
                      hover:shadow-indigo-500/10
                      transition-all duration-300
                      dark:border-slate-800
                      dark:bg-slate-900/60
                      dark:hover:border-indigo-500/50
                      dark:hover:shadow-indigo-900/20
                      backdrop-blur-md"
                  >

                    {/* CARD HEADER */}

                    <div className="flex items-center justify-between mb-4">

                      <span
                        className={`w-11 h-11 rounded-xl
                          bg-gradient-to-br ${accent}
                          flex items-center justify-center
                          shadow-lg`}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </span>

                      <span
                        className="text-[10px] uppercase
                          tracking-widest
                          text-slate-500 dark:text-slate-400"
                      >
                        {tag}
                      </span>

                    </div>

                    {/* TITLE */}

                    <h3
                      className="font-semibold
                        text-slate-900 dark:text-white
                        mb-3"
                    >
                      {title}
                    </h3>

                    {/* POINTS */}

                    <ul className="space-y-2">

                      {points.map((p) => (

                        <li
                          key={p}
                          className="flex items-start gap-2
                            text-sm
                            text-slate-600 dark:text-slate-400"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5
                              rounded-full
                              bg-indigo-500 dark:bg-indigo-400
                              shrink-0"
                          />

                          {p}

                        </li>

                      ))}

                    </ul>

                  </Spotlight>

                )
              )}

            </div>

            {/* --------------------------------------------------
                EDUCATION & EXPERIENCE
            -------------------------------------------------- */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {FACTS.map(({ label, title, sub, Icon, now }) => (

                <div
                  key={title}
                  className={`rounded-2xl border p-5
                    flex gap-4
                    transition-all duration-300
                    ${now
                      ? "border-indigo-200 bg-indigo-50/80 dark:border-indigo-500/40 dark:bg-indigo-500/5"
                      : "border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40"
                    }`}
                >

                  {/* ICON */}

                  <span
                    className="w-10 h-10 shrink-0
                      rounded-xl
                      bg-indigo-100
                      border border-indigo-200
                      flex items-center justify-center
                      dark:bg-indigo-500/10
                      dark:border-indigo-500/20"
                  >
                    <Icon
                      className="w-5 h-5
                        text-indigo-600 dark:text-indigo-400"
                    />
                  </span>

                  {/* DETAILS */}

                  <div className="min-w-0">

                    <p
                      className="text-[10px] uppercase
                        tracking-widest
                        text-slate-500 dark:text-slate-400
                        flex flex-wrap items-center gap-2"
                    >
                      {label}

                      {now && (
                        <span
                          className="px-1.5 py-0.5 rounded
                            bg-green-100 text-green-700
                            dark:bg-green-500/15
                            dark:text-green-400
                            normal-case tracking-normal"
                        >
                          Now
                        </span>
                      )}
                    </p>

                    <p
                      className="font-medium text-sm
                        text-slate-900 dark:text-white
                        mt-1"
                    >
                      {title}
                    </p>

                    <p
                      className="text-xs
                        text-slate-600 dark:text-slate-400
                        mt-1 leading-relaxed"
                    >
                      {sub}
                    </p>

                  </div>

                </div>

              ))}

            </div>

            {/* --------------------------------------------------
                PERSONAL DETAILS
            -------------------------------------------------- */}

            <div>

              <button
                onClick={() => setShowInfo(!showInfo)}
                aria-expanded={showInfo}
                className="inline-flex items-center gap-2
                  px-6 py-2.5
                  bg-gradient-to-r from-purple-600 to-indigo-600
                  text-white text-sm font-medium
                  rounded-full
                  hover:opacity-90
                  hover:scale-[1.02]
                  active:scale-95
                  transition-all duration-300
                  shadow-lg shadow-indigo-500/20"
              >
                <Sparkles size={15} />

                {showInfo
                  ? "Hide personal details"
                  : "Personal details"}
              </button>

              {/* EXPANDABLE DETAILS */}

              {showInfo && (

                <div
                  className="mt-4
                    rounded-2xl
                    border border-slate-200
                    bg-white
                    shadow-sm
                    dark:border-slate-800
                    dark:bg-slate-900/60
                    p-6
                    animate-fade-in
                    transition-colors duration-300"
                >

                  <div className="flex items-center gap-2 mb-5">

                    <Briefcase
                      size={17}
                      className="text-indigo-600 dark:text-indigo-400"
                    />

                    <h3
                      className="font-semibold text-sm
                        text-slate-900 dark:text-white"
                    >
                      Personal Information
                    </h3>

                  </div>

                  <dl
                    className="grid grid-cols-1 sm:grid-cols-2
                      gap-x-8 gap-y-5"
                  >

                    {PERSONAL.map(([k, v]) => (

                      <div key={k} className="flex flex-col gap-1">

                        <dt
                          className="text-[10px] uppercase
                            tracking-widest
                            text-indigo-600 dark:text-indigo-400"
                        >
                          {k}
                        </dt>

                        <dd
                          className="text-sm
                            text-slate-700 dark:text-slate-300
                            break-words"
                        >
                          {v}
                        </dd>

                      </div>

                    ))}

                  </dl>

                </div>

              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

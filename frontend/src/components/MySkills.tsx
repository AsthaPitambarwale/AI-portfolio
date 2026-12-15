
import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Search, Sigma, Sparkles } from "lucide-react";
import { FaCss3Alt } from "react-icons/fa";

import {
  SiBootstrap,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiJupyter,
  SiKeras,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPhp,
  SiPlotly,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiScipy,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";

import type { IconComponent } from "../lib/techIcons";
import { Spotlight } from "./Spotlight";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

interface Skill {
  name: string;
  note: string;
  icon: IconComponent;
  color: string;
}

interface Group {
  key: string;
  label: string;
  blurb: string;
  skills: Skill[];
}

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

const NEUTRAL = "#94a3b8";

const GROUPS: Group[] = [
  {
    key: "ai",
    label: "AI · ML · GenAI",
    blurb:
      "What I'm sharpening at C-DAC: models, deep learning, LLMs and shipping them.",
    skills: [
      { name: "Python", note: "Core language", icon: SiPython, color: "#3b82f6" },
      { name: "scikit-learn", note: "Classical ML", icon: SiScikitlearn, color: "#f7931e" },
      { name: "TensorFlow", note: "Deep learning", icon: SiTensorflow, color: "#ff6f00" },
      { name: "PyTorch", note: "Deep learning", icon: SiPytorch, color: "#ee4c2c" },
      { name: "Keras", note: "Neural networks", icon: SiKeras, color: "#ef4444" },
      { name: "OpenCV", note: "Computer vision", icon: SiOpencv, color: "#8b5cf6" },
      { name: "Hugging Face", note: "NLP & transformers", icon: SiHuggingface, color: "#ffd21e" },
      { name: "LLMs & Prompting", note: "Generative AI", icon: Sparkles, color: "#f0abfc" },
      { name: "RAG / LangChain", note: "Retrieval apps", icon: Brain, color: "#34d399" },
      { name: "FastAPI", note: "Model serving", icon: SiFastapi, color: "#14b8a6" },
    ],
  },
  {
    key: "data",
    label: "Data Science",
    blurb: "Understand the data before modelling it.",
    skills: [
      { name: "NumPy", note: "Numerical computing", icon: SiNumpy, color: "#4dabcf" },
      { name: "Pandas", note: "Data wrangling", icon: SiPandas, color: "#ec4899" },
      { name: "SciPy", note: "Scientific computing", icon: SiScipy, color: "#60a5fa" },
      { name: "Plotly", note: "Visualisation", icon: SiPlotly, color: "#818cf8" },
      { name: "Jupyter", note: "Notebooks", icon: SiJupyter, color: "#f37626" },
      { name: "Statistics", note: "Probability & inference", icon: Sigma, color: "#a78bfa" },
      { name: "EDA", note: "Exploratory analysis", icon: Search, color: "#2dd4bf" },
    ],
  },
  {
    key: "full",
    label: "Full Stack",
    blurb: "Complete products: interface, API and database.",
    skills: [
      { name: "React", note: "UI library", icon: SiReact, color: "#61dafb" },
      { name: "Next.js", note: "React framework", icon: SiNextdotjs, color: NEUTRAL },
      { name: "TypeScript", note: "Typed JavaScript", icon: SiTypescript, color: "#3178c6" },
      { name: "JavaScript", note: "Web language", icon: SiJavascript, color: "#f7df1e" },
      { name: "HTML5", note: "Markup", icon: SiHtml5, color: "#e34f26" },
      { name: "CSS3", note: "Styling", icon: FaCss3Alt, color: "#1572b6" },
      { name: "Tailwind CSS", note: "Utility-first CSS", icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Bootstrap", note: "UI kit", icon: SiBootstrap, color: "#7952b3" },
      { name: "Node.js", note: "Runtime", icon: SiNodedotjs, color: "#5fa04e" },
      { name: "Express", note: "REST APIs", icon: SiExpress, color: NEUTRAL },
      { name: "Django", note: "Python backend", icon: SiDjango, color: "#44b78b" },
      { name: "Flask", note: "Python micro-framework", icon: SiFlask, color: NEUTRAL },
      { name: "PHP", note: "Server-side", icon: SiPhp, color: "#8892bf" },
      { name: "Laravel", note: "PHP framework", icon: SiLaravel, color: "#ff2d20" },
      { name: "MySQL", note: "SQL database", icon: SiMysql, color: "#38a3d1" },
      { name: "MongoDB", note: "NoSQL database", icon: SiMongodb, color: "#47a248" },
      { name: "Firebase", note: "Backend as a service", icon: SiFirebase, color: "#ffca28" },
    ],
  },
  {
    key: "tools",
    label: "Tools",
    blurb: "Everyday workflow and deployment.",
    skills: [
      { name: "Git", note: "Version control", icon: SiGit, color: "#f05032" },
      { name: "GitHub", note: "Collaboration", icon: SiGithub, color: NEUTRAL },
      { name: "Docker", note: "Containers", icon: SiDocker, color: "#2496ed" },
      { name: "Vite", note: "Build tool", icon: SiVite, color: "#646cff" },
      { name: "Postman", note: "API testing", icon: SiPostman, color: "#ff6c37" },
      { name: "Vercel", note: "Deployment", icon: SiVercel, color: NEUTRAL },
      { name: "C++", note: "Programming language", icon: SiCplusplus, color: "#3b82f6" },
    ],
  },
];

// --------------------------------------------------
// MAIN SKILLS COMPONENT
// --------------------------------------------------

export default function MySkills() {
  const [tab, setTab] = useState(GROUPS[0].key);

  const group = GROUPS.find((g) => g.key === tab) ?? GROUPS[0];

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-20 sm:py-24
        px-4 sm:px-6 lg:px-8
        bg-slate-50 dark:bg-slate-950
        text-slate-900 dark:text-white
        transition-colors duration-300"
    >
      {/* BACKGROUND EFFECTS */}

      <div
        className="absolute top-0 left-1/4
          w-80 h-80 rounded-full
          bg-indigo-400/10 dark:bg-indigo-600/10
          blur-[120px] pointer-events-none"
      />

      <div
        className="absolute bottom-0 right-0
          w-80 h-80 rounded-full
          bg-purple-400/10 dark:bg-purple-600/10
          blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto">

        {/* HEADING */}

        <div className="text-center mb-10">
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
            Toolkit
          </div>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl
              font-bold tracking-tight
              !text-slate-900 dark:!text-white"
          >
            My{" "}
            <span
              className="bg-gradient-to-r
                from-purple-600 via-indigo-600 to-fuchsia-600
                dark:from-purple-400 dark:via-indigo-400 dark:to-fuchsia-400
                bg-clip-text text-transparent"
            >
              Skills.
            </span>
          </h2>

          <p
            className="text-sm sm:text-base
              text-slate-500 dark:text-slate-400
              mt-4 max-w-xl mx-auto leading-relaxed"
          >
            From training models to shipping them as full stack products.
          </p>
        </div>

        {/* CATEGORY TABS */}

        <div className="flex justify-center mb-4">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="inline-flex flex-wrap justify-center gap-1.5
              p-1.5 rounded-2xl
              bg-white border border-slate-200 shadow-sm
              dark:bg-slate-900
              dark:border-white/[0.08]
              dark:shadow-black/20"
          >
            {GROUPS.map((g) => (
              <button
                key={g.key}
                role="tab"
                aria-selected={tab === g.key}
                onClick={() => setTab(g.key)}
                className={`px-4 py-2.5 rounded-xl
                  text-xs sm:text-sm font-medium
                  transition-all duration-300
                  ${
                    tab === g.key
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 !text-white shadow-lg shadow-indigo-500/20"
                      : "text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/[0.06]"
                  }`}
              >
                {g.label}

                <span className="ml-1.5 opacity-60 text-[10px]">
                  {g.skills.length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* CATEGORY DESCRIPTION */}

        <motion.p
          key={group.key}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="text-center text-xs sm:text-sm
            text-slate-500 dark:text-slate-400
            mb-10"
        >
          {group.blurb}
        </motion.p>

        {/* SKILL CARDS */}

        <motion.div
          key={group.key + "-skills"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3
            md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {group.skills.map((s, i) => {
            const Icon = s.icon;

            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.35,
                  delay: i * 0.04,
                }}
                whileHover={{ y: -6 }}
                className="h-full"
              >
                <Spotlight
                  className="h-full rounded-2xl
                    border border-slate-200
                    bg-white
                    p-5
                    shadow-sm
                    hover:border-indigo-300
                    hover:shadow-xl
                    hover:shadow-indigo-500/10
                    transition-all duration-300
                    dark:border-white/[0.08]
                    dark:bg-slate-900/70
                    dark:hover:border-indigo-500/50
                    dark:hover:shadow-indigo-900/20
                    backdrop-blur-md"
                >
                  {/* ICON */}

                  <div
                    className="w-12 h-12 rounded-xl
                      flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: `${s.color}22`,
                      boxShadow: `inset 0 0 0 1px ${s.color}33`,
                    }}
                  >
                    <Icon
                      className="text-2xl"
                      style={{ color: s.color }}
                    />
                  </div>

                  {/* SKILL NAME */}

                  <h3
                    className="font-semibold text-sm
                      !text-slate-900 dark:!text-white
                      tracking-tight"
                  >
                    {s.name}
                  </h3>

                  {/* SKILL DESCRIPTION */}

                  <p
                    className="text-xs
                      text-slate-500 dark:text-slate-400
                      mt-1 leading-relaxed"
                  >
                    {s.note}
                  </p>
                </Spotlight>
              </motion.div>
            );
          })}
        </motion.div>

        {/* BOTTOM DECORATION */}

        <div className="flex justify-center mt-12">
          <div
            className="flex items-center gap-2
              text-xs tracking-wider uppercase
              text-slate-400 dark:text-slate-500"
          >
            <Sparkles size={13} className="text-indigo-500" />
            Always Learning · Always Building
            <Sparkles size={13} className="text-purple-500" />
          </div>
        </div>

      </div>
    </section>
  );
}


import {
  Instagram,
  Github,
  Linkedin,
  Download,
  Bot,
  ArrowDown,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CountUp } from "./CountUp";
import { HeroBackdrop } from "./HeroBackdrop";
import { learningModules } from "../data/learning";

const ROLES = [
  "AI / ML Developer",
  "Generative AI Engineer",
  "Full Stack Developer",
];

export const Hero = ({ onAskAI }: { onAskAI: () => void }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  // Rotate headline role
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2600);

    return () => clearInterval(id);
  }, []);

  const socialLinks = [
    {
      Icon: Instagram,
      url: "https://www.instagram.com/pitamberwale.astha",
      label: "Instagram",
    },
    {
      Icon: Github,
      url: "https://github.com/AsthaPitambarwale",
      label: "GitHub",
    },
    {
      Icon: Linkedin,
      url: "https://www.linkedin.com/in/astha-pitambarwale-a32028316/",
      label: "LinkedIn",
    },
  ];

  const stats = [
    { n: 20, s: "+", label: "Projects built" },
    { n: learningModules.length, s: "", label: "AI/ML modules" },
    { n: 8, s: "", label: "Certificates" },
  ];

  const technologies = [
    "Python",
    "scikit-learn",
    "TensorFlow",
    "PyTorch",
    "LLMs & RAG",
    "FastAPI",
    "React",
    "Node.js",
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300"
    >
      {/* Background animations */}
      <HeroBackdrop />

      {/* Animated glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[550px] h-[550px] rounded-full bg-purple-600/10 dark:bg-purple-600/20 blur-[140px] animate-pulse" />

        <div
          className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full bg-indigo-600/10 dark:bg-indigo-600/20 blur-[120px] animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />

        <div
          className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-pink-500/5 dark:bg-pink-500/10 blur-[120px] animate-pulse"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center animate-float">

          {/* Social icons */}
          <div className="flex justify-center gap-4 mb-8">
            {socialLinks.map(({ Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 flex items-center justify-center rounded-xl
                  bg-white/80 dark:bg-slate-900/80
                  border border-slate-200 dark:border-slate-800
                  text-slate-500 dark:text-slate-400
                  hover:text-indigo-600 dark:hover:text-indigo-400
                  hover:border-indigo-500
                  hover:shadow-[0_0_25px_rgba(99,102,241,0.3)]
                  dark:hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]
                  hover:-translate-y-1
                  transition-all duration-300"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300 text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
            Open to AI / ML & GenAI Opportunities
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 dark:from-purple-400 dark:via-pink-500 dark:to-indigo-500 bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
              Astha Pitambarwale
            </span>
          </h1>

          {/* Animated role */}
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-3 h-8">
            <span
              key={roleIndex}
              className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-300 dark:to-indigo-300 bg-clip-text text-transparent animate-fade-in"
            >
              {ROLES[roleIndex]}
            </span>
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
            Learning AI &amp; ML at C-DAC • Full Stack Developer • Problem Solver
          </p>

          {/* Description */}
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-8 max-w-2xl mx-auto mb-10">
            I train and build machine learning and LLM-powered solutions with
            Python, scikit-learn, TensorFlow/PyTorch and RAG, then ship them as
            complete products using React, TypeScript, Node.js and FastAPI.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <a
              href="https://drive.google.com/file/d/1Jl3WdEbiEqgoGmdGUMoAMZrOirLkeanT/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2
                px-8 py-4 rounded-full font-semibold text-white
                bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600
                bg-[length:200%] animate-gradient
                shadow-[0_0_35px_rgba(99,102,241,0.35)]
                hover:shadow-[0_0_50px_rgba(99,102,241,0.65)]
                hover:scale-105 transition-all duration-300"
            >
              <Download className="w-5 h-5" />
              Download CV
            </a>

            <button
              onClick={onAskAI}
              className="flex items-center justify-center gap-2
                px-8 py-4 rounded-full
                border border-slate-300 dark:border-slate-700
                bg-white/70 dark:bg-slate-900/50
                text-slate-700 dark:text-slate-300
                hover:border-indigo-500
                hover:text-indigo-600 dark:hover:text-indigo-400
                hover:shadow-[0_0_25px_rgba(99,102,241,0.25)]
                dark:hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]
                hover:scale-105 transition-all duration-300"
            >
              <Bot className="w-5 h-5" />
              Ask My AI Agent
            </button>
          </div>

          {/* Statistics */}
          <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5 max-w-xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 dark:border-slate-800
                  bg-white/80 dark:bg-slate-900/70
                  backdrop-blur-md py-4 px-2
                  shadow-sm dark:shadow-none
                  transition-colors duration-300"
              >
                <div className="text-2xl sm:text-3xl font-bold text-gradient">
                  <CountUp to={stat.n} suffix={stat.s} />
                </div>

                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Technology tags */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="text-[11px] px-3 py-1 rounded-full
                  border border-slate-200 dark:border-slate-800
                  bg-white/70 dark:bg-slate-900/60
                  text-slate-600 dark:text-slate-400
                  transition-colors duration-300"
              >
                {technology}
              </span>
            ))}
          </div>

          {/* Scroll down */}
          <a
            href="#about"
            aria-label="Scroll down"
            className="inline-block mt-10 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors animate-bounce"
          >
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

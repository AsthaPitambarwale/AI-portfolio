
import {
  ArrowUp,
  ArrowUpRight,
  Bot,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";

import {
  CV_URL,
  EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOCATION,
} from "../config";

const SOCIALS = [
  { Icon: Github, url: GITHUB_URL, label: "GitHub" },
  { Icon: Linkedin, url: LINKEDIN_URL, label: "LinkedIn" },
  { Icon: Instagram, url: INSTAGRAM_URL, label: "Instagram" },
];

const EXPLORE = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "AI / ML learning", href: "#learning" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
];

export const Footer = ({ onAskAI }: { onAskAI: () => void }) => {
  return (
    <footer className="relative isolate overflow-hidden border-t border-slate-200 bg-slate-50 text-slate-800 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[260px] w-[600px] -translate-x-1/2 rounded-full bg-purple-400/10 blur-[120px] dark:bg-purple-600/10" />
        <div className="absolute bottom-0 right-0 h-[220px] w-[220px] rounded-full bg-indigo-400/10 blur-[100px] dark:bg-indigo-600/10" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-8 pt-16">

        {/* CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-purple-500/70 via-indigo-500/40 to-pink-500/50 p-px shadow-xl shadow-indigo-500/5">
          <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-white px-6 py-10 text-center transition-colors duration-300 sm:px-12 lg:flex-row lg:text-left dark:bg-slate-900">

            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                <span className="text-gradient">
                  Have an AI idea or a role in mind?
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                I’m open to AI / ML and GenAI opportunities. Say hello,
                or ask my AI assistant anything about my work.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5 hover:opacity-90 hover:shadow-[0_0_28px_rgba(99,102,241,0.4)]"
              >
                <Mail className="h-4 w-4" />
                Say hello
              </a>

              <button
                onClick={onAskAI}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
              >
                <Bot className="h-4 w-4" />
                Ask my AI assistant
              </button>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-14 grid grid-cols-2 gap-10 md:grid-cols-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 shadow-lg shadow-indigo-500/20">
                <span className="font-bold text-white">A</span>
              </span>

              <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Astha Pitambarwale
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-400">
              AI / ML &amp; GenAI developer in the making (C-DAC) and
              Full Stack developer, building intelligent, scalable products.
            </p>

            {/* Availability */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-green-600/20 bg-green-500/10 px-3 py-1 text-xs text-green-700 dark:border-green-500/30 dark:text-green-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600 dark:bg-green-500" />
              </span>
              Open to opportunities
            </div>

            {/* Social icons */}
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:bg-indigo-600 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-500"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-500">
              Explore
            </h3>

            <ul className="space-y-3 text-sm">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="inline-block text-slate-600 transition-all duration-300 hover:translate-x-1 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div className="md:col-span-4">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-500">
              Get in touch
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-3 break-all text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                  {EMAIL}
                </a>
              </li>

              <li className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {LOCATION}
              </li>

              <li>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-slate-700 transition-all hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 md:flex-row dark:border-slate-800">

          <p className="text-center text-xs text-slate-500 md:text-left">
            © {new Date().getFullYear()} Astha Pitambarwale.
            All rights reserved.
          </p>

          <p className="text-center text-xs text-slate-500">
            Built with React · TypeScript · Tailwind CSS · FastAPI
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
          >
            <ArrowUp className="h-4 w-4 text-white" />
          </a>
        </div>

        {/* Giant wordmark */}
        <div
          className="pointer-events-none -mb-4 mt-6 select-none overflow-hidden md:-mb-8"
          aria-hidden="true"
        >
          <p className="bg-gradient-to-b from-indigo-600/20 to-indigo-600/[0.03] bg-clip-text text-center text-[22vw] font-black leading-[0.82] tracking-tighter text-transparent md:text-[12rem]">
            ASTHA
          </p>
        </div>
      </div>
    </footer>
  );
};

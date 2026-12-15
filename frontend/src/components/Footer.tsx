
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
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950 text-slate-100 transition-colors duration-300">

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[260px] bg-purple-600/10 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-8">

        {/* CTA */}
        <div className="rounded-3xl p-px bg-gradient-to-r from-purple-500/60 via-indigo-500/30 to-pink-500/40">
          <div className="rounded-3xl bg-slate-950 px-6 py-10 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left transition-colors duration-300">

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                <span className="text-gradient">
                  Have an AI idea or a role in mind?
                </span>
              </h2>

              <p className="mt-3 text-sm text-slate-400 max-w-xl">
                I’m open to AI / ML and GenAI opportunities. Say hello,
                or ask my AI assistant anything about my work.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 shrink-0">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 hover:shadow-[0_0_28px_rgba(99,102,241,0.5)] transition-all"
              >
                <Mail className="w-4 h-4" />
                Say hello
              </a>

              <button
                onClick={onAskAI}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm border border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-indigo-400 transition-all"
              >
                <Bot className="w-4 h-4" />
                Ask my AI assistant
              </button>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 mt-14">

          {/* Brand */}
          <div className="col-span-2 md:col-span-5">

            <a href="#home" className="inline-flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-900/40">
                <span className="text-white font-bold">A</span>
              </span>

              <span className="font-semibold text-lg text-slate-100">
                Astha Pitambarwale
              </span>
            </a>

            <p className="mt-4 text-sm text-slate-400 leading-7 max-w-sm">
              AI / ML &amp; GenAI developer in the making (C-DAC) and
              Full Stack developer, building intelligent, scalable products.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              Open to opportunities
            </div>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {SOCIALS.map(({ Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-indigo-600 hover:shadow-[0_0_20px_rgba(99,102,241,0.6)] hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-widest text-slate-500 mb-5">
              Explore
            </h3>

            <ul className="space-y-3 text-sm">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-slate-400 hover:text-indigo-400 hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-widest text-slate-500 mb-5">
              Get in touch
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-3 text-slate-400 hover:text-indigo-400 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                  {EMAIL}
                </a>
              </li>

              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                {LOCATION}
              </li>

              <li>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-indigo-400 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-slate-500 text-center md:text-left">
            © {new Date().getFullYear()} Astha Pitambarwale.
            All rights reserved.
          </p>

          <p className="text-xs text-slate-500 text-center">
            Built with React · TypeScript · Tailwind CSS · FastAPI
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center hover:scale-110 hover:shadow-[0_0_25px_rgba(99,102,241,0.7)] transition-all duration-300"
          >
            <ArrowUp className="w-4 h-4 text-white" />
          </a>
        </div>

        {/* Giant wordmark */}
        <div
          className="mt-4 -mb-4 md:-mb-8 select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <p className="text-center font-black leading-[0.82] tracking-tighter text-[22vw] md:text-[12rem] bg-gradient-to-b from-indigo-500/25 to-indigo-500/5 bg-clip-text text-transparent">
            ASTHA
          </p>
        </div>
      </div>
    </footer>
  );
};

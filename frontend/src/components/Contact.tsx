import { useState, type FormEvent } from "react";
import { Check, Copy, Github, Instagram, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, LOCATION } from "../config";
import { RagPipelineSVG } from "./animations/RagPipelineSVG";
import { Spotlight } from "./Spotlight";

const TOPICS = ["AI / ML role", "Full Stack role", "Project / Freelance", "Just saying hi"];

const inputClass =
  "w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all";

const LINKS = [
  { label: "LinkedIn", value: "Connect professionally", href: LINKEDIN_URL, Icon: Linkedin },
  { label: "GitHub", value: "See the code", href: GITHUB_URL, Icon: Github },
  { label: "Instagram", value: "@pitamberwale.astha", href: INSTAGRAM_URL, Icon: Instagram },
];

export const Contact = () => {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  // No backend needed: opens the visitor's mail app with the message filled in
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get("first") ?? ""} ${f.get("last") ?? ""}`.trim();
    const body = `${message}\n\n— ${name}\n${f.get("email") ?? ""}\n${f.get("phone") ?? ""}`;
    const subject = `[${topic}] Portfolio message from ${name || "a visitor"}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked - the address is still visible to copy by hand */
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-indigo-400 mb-3">Contact</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Let’s build something intelligent</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Hiring for an AI / ML role, planning a project, or just curious? Send a message and I’ll get back to you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* ---------------- Left column ---------------- */}
          <div className="lg:col-span-2 space-y-5">
            {/* Availability + email */}
            <Spotlight className="rounded-2xl border border-slate-800 bg-slate-950/70 backdrop-blur-md p-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                Open to AI / ML &amp; GenAI opportunities
              </div>

              <p className="text-xs text-slate-500 mb-2">Email</p>
              <div className="flex items-center gap-2">
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 min-w-0 group">
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-indigo-400" />
                  </span>
                  <span className="text-sm font-medium truncate group-hover:text-indigo-400 transition-colors">{EMAIL}</span>
                </a>
                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="ml-auto shrink-0 p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-3 mt-4 text-sm text-slate-400">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-slate-800/60 border border-slate-800 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-slate-400" />
                </span>
                {LOCATION}
              </div>
            </Spotlight>

            {/* Social links */}
            <div className="grid grid-cols-1 gap-3">
              {LINKS.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 backdrop-blur-md px-5 py-4 hover:border-indigo-500/50 hover:-translate-y-0.5 transition-all"
                >
                  <span className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-indigo-400" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium group-hover:text-indigo-400 transition-colors">{label}</span>
                    <span className="block text-xs text-slate-500 truncate">{value}</span>
                  </span>
                  <span className="ml-auto text-slate-600 group-hover:text-indigo-400 transition-colors" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>

            {/* RAG animation card (dark "screen" so SVG colours work in both themes) */}
            <div className="rounded-2xl border border-indigo-500/20 bg-[#0b1020] p-4">
              <RagPipelineSVG className="w-full max-w-[340px] mx-auto" />
              <p className="text-[11px] text-slate-400 mt-1 text-center">
                The same RAG flow powers the AI assistant on this site.
              </p>
            </div>
          </div>

          {/* ---------------- Right column: form ---------------- */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl p-px bg-gradient-to-br from-purple-500/60 via-indigo-500/30 to-pink-500/40">
              <form onSubmit={handleSubmit} className="space-y-5 bg-slate-950 rounded-3xl p-6 sm:p-8">
                <div>
                  <h3 className="text-lg font-semibold">Send a message</h3>
                  <p className="text-xs text-slate-500 mt-1">Pick a topic so I can reply faster.</p>
                </div>

                {/* Topic chips */}
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="What is this about?">
                  {TOPICS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      role="radio"
                      aria-checked={topic === t}
                      onClick={() => setTopic(t)}
                      className={`px-4 py-2 rounded-full text-xs transition-all ${
                        topic === t
                          ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                          : "bg-slate-900 border border-slate-800 text-slate-400 hover:border-indigo-500/50 hover:text-indigo-400"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-first" className="block text-xs text-slate-400 mb-1.5">First name *</label>
                    <input id="c-first" type="text" name="first" required autoComplete="given-name" placeholder="Jane" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="c-last" className="block text-xs text-slate-400 mb-1.5">Last name</label>
                    <input id="c-last" type="text" name="last" autoComplete="family-name" placeholder="Doe" className={inputClass} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-xs text-slate-400 mb-1.5">Email *</label>
                    <input id="c-email" type="email" name="email" required autoComplete="email" placeholder="you@company.com" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs text-slate-400 mb-1.5">Phone</label>
                    <input id="c-phone" type="tel" name="phone" autoComplete="tel" placeholder="Optional" className={inputClass} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1.5">
                    <label htmlFor="c-message" className="text-xs text-slate-400">Message *</label>
                    <span className="text-[11px] text-slate-500">{message.length}/1000</span>
                  </div>
                  <textarea
                    id="c-message"
                    name="message"
                    required
                    rows={5}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role or project…"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium rounded-xl hover:opacity-90 hover:shadow-[0_0_30px_rgba(99,102,241,0.45)] transition-all shadow-lg shadow-indigo-900/30"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>

                {sent && (
                  <p className="text-xs text-center text-slate-400" role="status">
                    Your mail app should open. If it doesn’t, write to <a className="text-indigo-400 underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

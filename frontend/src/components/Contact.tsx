
import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

import {
  EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOCATION,
} from "../config";

import { RagPipelineSVG } from "./animations/RagPipelineSVG";
import { Spotlight } from "./Spotlight";

const TOPICS = [
  "AI / ML role",
  "Full Stack role",
  "Project / Freelance",
  "Just saying hi",
];

const inputClass =
  "w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all";

const LINKS = [
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: LINKEDIN_URL,
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "See the code",
    href: GITHUB_URL,
    Icon: Github,
  },
  {
    label: "Instagram",
    value: "@pitamberwale.astha",
    href: INSTAGRAM_URL,
    Icon: Instagram,
  },
];

export const Contact = () => {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  // Open visitor's email application with the message filled in
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const f = new FormData(e.currentTarget);

    const name = `${f.get("first") ?? ""} ${f.get("last") ?? ""
      }`.trim();

    const body = `${message}\n\n— ${name}\n${f.get("email") ?? ""}\n${f.get("phone") ?? ""
      }`;

    const subject = `[${topic}] Portfolio message from ${name || "a visitor"
      }`;

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  // Copy email address
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable - email remains visible
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-900 px-4 py-16 text-white sm:px-6 lg:px-8"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-purple-600/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10 text-center">

          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-indigo-400">
            Contact
          </p>

          <h2 className="mb-3 text-2xl font-bold sm:text-3xl md:text-4xl">
            <span className="text-gradient">
              Let’s build something intelligent
            </span>
          </h2>

          <p className="mx-auto max-w-lg text-xs leading-6 text-slate-400 sm:text-sm">
            Hiring for an AI / ML role, planning a project, or just curious?
            Send a message and I’ll get back to you.
          </p>

        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-5 lg:gap-6">

          {/* Left Column */}
          <div className="space-y-3.5 lg:col-span-2">

            {/* Availability and Email */}
            <Spotlight className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 backdrop-blur-md">

              {/* Availability */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 text-[10px] font-medium text-green-400 sm:text-xs">

                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>

                Open to AI / ML &amp; GenAI opportunities

              </div>

              {/* Email */}
              <p className="mb-2 text-[11px] text-slate-500">
                Email
              </p>

              <div className="flex items-center gap-2">

                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex min-w-0 items-center gap-2.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10">
                    <Mail className="h-4 w-4 text-indigo-400" />
                  </span>

                  <span className="truncate text-xs font-medium transition-colors group-hover:text-indigo-400 sm:text-sm">
                    {EMAIL}
                  </span>
                </a>

                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="ml-auto shrink-0 rounded-lg border border-slate-800 p-2 text-slate-400 transition-colors hover:border-indigo-500/50 hover:text-indigo-400"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-green-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>

              </div>

              {/* Location */}
              <div className="mt-4 flex items-center gap-2.5 text-xs text-slate-400">

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-800/60">
                  <MapPin className="h-4 w-4 text-slate-400" />
                </span>

                {LOCATION}

              </div>

            </Spotlight>

            {/* Social Links */}
            <div className="grid grid-cols-1 gap-2.5">

              {LINKS.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/50"
                >

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10">
                    <Icon className="h-4 w-4 text-indigo-400" />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-xs font-semibold transition-colors group-hover:text-indigo-400">
                      {label}
                    </span>

                    <span className="block truncate text-[11px] text-slate-500">
                      {value}
                    </span>
                  </span>

                  <span
                    className="ml-auto text-sm text-slate-600 transition-colors group-hover:text-indigo-400"
                    aria-hidden="true"
                  >
                    ↗
                  </span>

                </a>
              ))}

            </div>

            {/* RAG Animation */}
            <div className="rounded-xl border border-indigo-500/20 bg-[#0b1020] p-3">

              <RagPipelineSVG className="mx-auto w-full max-w-[280px]" />

              <p className="mt-1 text-center text-[10px] text-slate-400">
                The same RAG flow powers the AI assistant on this site.
              </p>

            </div>

          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-3">

            <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-to-br from-purple-500/50 via-indigo-500/30 to-pink-500/30 p-px">

              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-2xl bg-slate-950 p-5 sm:p-6"
              >

                {/* Form Heading */}
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Send a message
                  </h3>

                  <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">
                    Pick a topic so I can reply faster.
                  </p>
                </div>

                {/* Topic Selection */}
                <div
                  className="flex flex-wrap gap-2"
                  role="radiogroup"
                  aria-label="What is this about?"
                >
                  {TOPICS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      role="radio"
                      aria-checked={topic === t}
                      onClick={() => setTopic(t)}
                      className={`rounded-full px-3 py-1.5 text-[10px] transition-all sm:text-[11px] ${topic === t
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                        : "border border-slate-800 bg-slate-900 text-slate-400 hover:border-indigo-500/50 hover:text-indigo-400"
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                {/* First and Last Name */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="c-first"
                      className="mb-1.5 block text-xs text-slate-400"
                    >
                      First name *
                    </label>

                    <input
                      id="c-first"
                      type="text"
                      name="first"
                      required
                      autoComplete="given-name"
                      placeholder="Jane"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="c-last"
                      className="mb-1.5 block text-xs text-slate-400"
                    >
                      Last name
                    </label>

                    <input
                      id="c-last"
                      type="text"
                      name="last"
                      autoComplete="family-name"
                      placeholder="Doe"
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="c-email"
                      className="mb-1.5 block text-xs text-slate-400"
                    >
                      Email *
                    </label>

                    <input
                      id="c-email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="c-phone"
                      className="mb-1.5 block text-xs text-slate-400"
                    >
                      Phone
                    </label>

                    <input
                      id="c-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="Optional"
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* Message */}
                <div>

                  <div className="mb-1.5 flex justify-between">

                    <label
                      htmlFor="c-message"
                      className="text-xs text-slate-400"
                    >
                      Message *
                    </label>

                    <span className="text-[10px] text-slate-500">
                      {message.length}/1000
                    </span>

                  </div>

                  <textarea
                    id="c-message"
                    name="message"
                    required
                    rows={4}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role or project..."
                    className={`${inputClass} resize-none`}
                  />

                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-900/20 transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_25px_rgba(99,102,241,0.35)] active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {/* Success Message */}
                {sent && (
                  <p
                    className="text-center text-xs text-slate-400"
                    role="status"
                  >
                    Your mail app should open. If it doesn’t, write to{" "}
                    <a
                      className="text-indigo-400 underline"
                      href={`mailto:${EMAIL}`}
                    >
                      {EMAIL}
                    </a>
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

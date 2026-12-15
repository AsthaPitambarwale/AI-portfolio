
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

// --------------------------------------------------
// TOPICS
// --------------------------------------------------

const TOPICS = [
  "AI / ML role",
  "Full Stack role",
  "Project / Freelance",
  "Just saying hi",
];

// --------------------------------------------------
// INPUT STYLES
// --------------------------------------------------

const inputClass =
  "w-full px-4 py-3 rounded-xl text-sm " +
  "bg-white border border-slate-200 text-slate-900 " +
  "placeholder-slate-400 " +
  "focus:outline-none focus:border-indigo-500 " +
  "focus:ring-2 focus:ring-indigo-500/20 " +
  "transition-all duration-200 " +
  "dark:bg-slate-900 dark:border-slate-800 " +
  "dark:text-white dark:placeholder-slate-500 " +
  "dark:focus:border-indigo-500";

// --------------------------------------------------
// SOCIAL LINKS
// --------------------------------------------------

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

// --------------------------------------------------
// CONTACT COMPONENT
// --------------------------------------------------

export const Contact = () => {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  // --------------------------------------------------
  // EMAIL SUBMISSION
  // --------------------------------------------------

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const f = new FormData(e.currentTarget);

    const name =
      `${f.get("first") ?? ""} ${f.get("last") ?? ""}`.trim();

    const body = `${message}\n\n— ${name}\n${f.get("email") ?? ""
      }\n${f.get("phone") ?? ""}`;

    const subject = `[${topic}] Portfolio message from ${name || "a visitor"
      }`;

    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  // --------------------------------------------------
  // COPY EMAIL
  // --------------------------------------------------

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable; email remains visible.
    }
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section
      id="contact"
      className="
        relative overflow-hidden
        py-20 sm:py-24
        px-4 sm:px-6 lg:px-8
        bg-slate-50 dark:bg-slate-950
        text-slate-900 dark:text-white
        transition-colors duration-300
      "
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
          absolute top-0 left-0
          w-80 h-80 rounded-full
          bg-purple-300/20 dark:bg-purple-600/10
          blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute bottom-0 right-0
          w-80 h-80 rounded-full
          bg-indigo-300/20 dark:bg-indigo-600/10
          blur-[120px]
          pointer-events-none
        "
      />

      <div className="relative max-w-6xl mx-auto">

        {/* --------------------------------------------------
            HEADER
        -------------------------------------------------- */}

        <div className="text-center mb-14">

          <p
            className="
              text-xs tracking-[0.3em]
              uppercase text-indigo-600
              dark:text-indigo-400 mb-3
            "
          >
            Contact
          </p>

          <h2
            className="
              text-3xl md:text-5xl
              font-bold mb-4
            "
          >
            <span className="text-gradient">
              Let’s build something intelligent
            </span>
          </h2>

          <p
            className="
              text-slate-500 dark:text-slate-400
              text-sm max-w-xl mx-auto
              leading-relaxed
            "
          >
            Hiring for an AI / ML role, planning a project,
            or just curious? Send a message and I’ll get
            back to you.
          </p>

        </div>

        {/* --------------------------------------------------
            MAIN GRID
        -------------------------------------------------- */}

        <div
          className="
            grid grid-cols-1 lg:grid-cols-5
            gap-6 lg:gap-8
          "
        >

          {/* LEFT COLUMN */}

          <div className="lg:col-span-2 space-y-5">

            {/* AVAILABILITY + EMAIL */}

            <Spotlight
              className="
                rounded-2xl
                border border-slate-200
                bg-white p-6
                shadow-sm backdrop-blur-md
                dark:border-slate-800
                dark:bg-slate-900/70
              "
            >

              {/* AVAILABILITY */}

              <div
                className="
                  inline-flex items-center gap-2
                  px-3 py-1.5 rounded-full mb-5
                  border border-green-500/30
                  bg-green-500/10
                  text-green-700 dark:text-green-400
                  text-xs
                "
              >
                <span className="relative flex h-2 w-2">

                  <span
                    className="
                      animate-ping absolute
                      inline-flex h-full w-full
                      rounded-full bg-green-400 opacity-75
                    "
                  />

                  <span
                    className="
                      relative inline-flex
                      rounded-full h-2 w-2
                      bg-green-500
                    "
                  />

                </span>

                Open to AI / ML &amp; GenAI opportunities

              </div>

              {/* EMAIL */}

              <p
                className="
                  text-xs text-slate-500
                  dark:text-slate-400 mb-2
                "
              >
                Email
              </p>

              <div className="flex items-center gap-2">

                <a
                  href={`mailto:${EMAIL}`}
                  className="
                    flex items-center gap-3
                    min-w-0 group
                  "
                >

                  <span
                    className="
                      w-10 h-10 shrink-0
                      rounded-xl
                      bg-indigo-50 border border-indigo-100
                      flex items-center justify-center
                      dark:bg-indigo-500/10
                      dark:border-indigo-500/20
                    "
                  >
                    <Mail
                      className="
                        w-5 h-5 text-indigo-600
                        dark:text-indigo-400
                      "
                    />
                  </span>

                  <span
                    className="
                      text-sm font-medium truncate
                      text-slate-800 dark:text-white
                      group-hover:text-indigo-600
                      dark:group-hover:text-indigo-400
                      transition-colors
                    "
                  >
                    {EMAIL}
                  </span>

                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="
                    ml-auto shrink-0 p-2
                    rounded-lg border
                    border-slate-200
                    text-slate-500
                    hover:text-indigo-600
                    hover:border-indigo-400
                    transition-colors
                    dark:border-slate-800
                    dark:text-slate-400
                    dark:hover:text-indigo-400
                    dark:hover:border-indigo-500
                  "
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

              </div>

              {/* LOCATION */}

              <div
                className="
                  flex items-center gap-3
                  mt-4 text-sm
                  text-slate-500 dark:text-slate-400
                "
              >

                <span
                  className="
                    w-10 h-10 shrink-0
                    rounded-xl
                    bg-slate-100 border border-slate-200
                    flex items-center justify-center
                    dark:bg-slate-800/60
                    dark:border-slate-800
                  "
                >
                  <MapPin className="w-5 h-5 text-indigo-500" />
                </span>

                {LOCATION}

              </div>

            </Spotlight>

            {/* SOCIAL LINKS */}

            <div className="grid grid-cols-1 gap-3">

              {LINKS.map(
                ({ label, value, href, Icon }) => (

                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group flex items-center gap-4
                      rounded-2xl
                      border border-slate-200
                      bg-white px-5 py-4
                      shadow-sm
                      hover:border-indigo-300
                      hover:-translate-y-0.5
                      hover:shadow-lg
                      transition-all duration-300
                      dark:border-slate-800
                      dark:bg-slate-900/70
                      dark:hover:border-indigo-500/50
                    "
                  >

                    <span
                      className="
                        w-10 h-10 rounded-xl
                        bg-indigo-50 border border-indigo-100
                        flex items-center justify-center
                        dark:bg-indigo-500/10
                        dark:border-indigo-500/20
                      "
                    >
                      <Icon
                        className="
                          w-5 h-5 text-indigo-600
                          dark:text-indigo-400
                        "
                      />
                    </span>

                    <span className="min-w-0">

                      <span
                        className="
                          block text-sm font-medium
                          text-slate-800 dark:text-white
                          group-hover:text-indigo-600
                          dark:group-hover:text-indigo-400
                          transition-colors
                        "
                      >
                        {label}
                      </span>

                      <span
                        className="
                          block text-xs
                          text-slate-500 dark:text-slate-400
                          truncate
                        "
                      >
                        {value}
                      </span>

                    </span>

                    <span
                      className="
                        ml-auto text-slate-400
                        group-hover:text-indigo-500
                        transition-colors
                      "
                      aria-hidden="true"
                    >
                      ↗
                    </span>

                  </a>

                )
              )}

            </div>

            {/* RAG ANIMATION */}

            <div
              className="
                rounded-2xl
                border border-indigo-200
                bg-[#0b1020] p-4
                dark:border-indigo-500/20
              "
            >

              <RagPipelineSVG
                className="w-full max-w-[340px] mx-auto"
              />

              <p
                className="
                  text-[11px] text-slate-400
                  mt-1 text-center
                "
              >
                The same RAG flow powers the AI assistant
                on this site.
              </p>

            </div>

          </div>

          {/* RIGHT COLUMN: CONTACT FORM */}

          <div className="lg:col-span-3">

            <div
              className="
                rounded-3xl p-px
                bg-gradient-to-br
                from-purple-500/60
                via-indigo-500/30
                to-pink-500/40
              "
            >

              <form
                onSubmit={handleSubmit}
                className="
                  space-y-5
                  bg-white rounded-3xl
                  p-6 sm:p-8
                  dark:bg-slate-900
                "
              >

                {/* FORM HEADER */}

                <div>

                  <h3
                    className="
                      text-lg font-semibold
                      text-slate-900 dark:text-white
                    "
                  >
                    Send a message
                  </h3>

                  <p
                    className="
                      text-xs text-slate-500
                      dark:text-slate-400 mt-1
                    "
                  >
                    Pick a topic so I can reply faster.
                  </p>

                </div>

                {/* TOPIC CHIPS */}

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
                      className={`
                        px-4 py-2 rounded-full
                        text-xs transition-all duration-200
                        ${topic === t
                          ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                          : "bg-slate-100 border border-slate-200 text-slate-600 hover:border-indigo-400 hover:text-indigo-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:border-indigo-500"
                        }
                      `}
                    >
                      {t}
                    </button>

                  ))}

                </div>

                {/* NAME FIELDS */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>

                    <label
                      htmlFor="c-first"
                      className="
                        block text-xs mb-1.5
                        text-slate-600 dark:text-slate-400
                      "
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
                      className="
                        block text-xs mb-1.5
                        text-slate-600 dark:text-slate-400
                      "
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

                {/* EMAIL + PHONE */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>

                    <label
                      htmlFor="c-email"
                      className="
                        block text-xs mb-1.5
                        text-slate-600 dark:text-slate-400
                      "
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
                      className="
                        block text-xs mb-1.5
                        text-slate-600 dark:text-slate-400
                      "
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

                {/* MESSAGE */}

                <div>

                  <div className="flex justify-between mb-1.5">

                    <label
                      htmlFor="c-message"
                      className="
                        text-xs
                        text-slate-600 dark:text-slate-400
                      "
                    >
                      Message *
                    </label>

                    <span
                      className="
                        text-[11px]
                        text-slate-400 dark:text-slate-500
                      "
                    >
                      {message.length}/1000
                    </span>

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

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="
                    w-full flex items-center
                    justify-center gap-2
                    px-6 py-3.5
                    bg-gradient-to-r
                    from-purple-600 to-indigo-600
                    text-white text-sm font-medium
                    rounded-xl
                    hover:opacity-90
                    hover:shadow-[0_0_30px_rgba(99,102,241,0.35)]
                    active:scale-[0.99]
                    transition-all duration-200
                    shadow-lg shadow-indigo-500/20
                  "
                >

                  <Send className="w-4 h-4" />
                  Send Message

                </button>

                {/* SUBMISSION MESSAGE */}

                {sent && (

                  <p
                    className="
                      text-xs text-center
                      text-slate-500 dark:text-slate-400
                    "
                    role="status"
                  >
                    Your mail app should open. If it doesn’t,
                    write to{" "}

                    <a
                      className="
                        text-indigo-600 underline
                        dark:text-indigo-400
                      "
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

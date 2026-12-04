import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { RagPipelineSVG } from "./animations/RagPipelineSVG";

const EMAIL = "asthapitambarwale21@gmail.com";

export const Contact = () => {
  const [sent, setSent] = useState(false);

  // No backend needed: opens the visitor's mail app with the message filled in
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get("first") ?? ""} ${f.get("last") ?? ""}`.trim();
    const body = `${f.get("message") ?? ""}\n\n— ${name}\n${f.get("email") ?? ""}\n${f.get("phone") ?? ""}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Portfolio message from ${name || "a visitor"}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="pt-6 pb-16 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
              Get In Touch
            </span>
          </h2>
          <p className="text-slate-400 text-sm">
            Let’s discuss your next project or AI idea.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-2">

          {/* Left - Animated RAG pipeline (from my GenAI module) */}
          <div className="flex-1 flex flex-col items-center w-full">
            <RagPipelineSVG className="w-full max-w-[450px] drop-shadow-2xl" />
            <p className="text-xs text-slate-500 mt-2 text-center">
              The same RAG flow powers the AI assistant on this site.
            </p>
          </div>

          {/* Right - Form */}
          <div className="flex-1 w-full max-w-lg">
            <form onSubmit={handleSubmit} className="space-y-5 bg-slate-950/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800">

              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="first" required placeholder="First Name"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
                <input
                  type="text"
                  name="last" placeholder="Last Name"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
              </div>

              {/* Email */}
              <input
                type="email"
                name="email"
                required
                placeholder="Email Address"
                className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
              />

              {/* Phone */}
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
              />

              {/* Message */}
              <textarea
                name="message" required placeholder="Your Message"
                rows={4}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all resize-none"
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all shadow-lg shadow-indigo-900/30"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
              {sent && (
                <p className="text-xs text-center text-slate-400">
                  Your mail app should open. Prefer email? Write to {EMAIL}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

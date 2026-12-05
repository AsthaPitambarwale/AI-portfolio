
import { useEffect, useRef, useState } from "react";
import { API_URL } from "../config";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: "user" | "ai" | "error";
  content: string;
}

const SUGGESTIONS = [
  {
    icon: "🎓",
    title: "Education",
    text: "What is Astha learning at C-DAC?",
  },
  {
    icon: "🤖",
    title: "AI / ML Projects",
    text: "Which AI/ML projects has she built?",
  },
  {
    icon: "💻",
    title: "Technical Skills",
    text: "What are her full stack skills?",
  },
];

const OFFLINE_MSG =
  "My AI brain isn't connected right now 😴 (the backend is offline). You can still explore the projects below or email Astha directly!";

async function readError(response: Response): Promise<string> {
  try {
    const data = await response.json();

    if (typeof data?.detail === "string") return data.detail;
    if (Array.isArray(data?.detail)) {
      return "Please type a shorter, valid question.";
    }
  } catch {
    // Response was not JSON
  }

  return `The assistant had a problem (error ${response.status}). Please try again.`;
}

export default function AIChat({ isOpen, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      content:
        "Hi! 👋 I'm Astha's AI assistant. Ask me anything about her AI/ML learning, technical skills, projects, or experience. I'm here to help!",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const push = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  const sendMessage = async (text?: string) => {
    const question = (text ?? input).trim();

    if (!question || loading) return;

    push({ role: "user", content: question });
    setInput("");

    if (!API_URL) {
      push({ role: "error", content: OFFLINE_MSG });
      return;
    }

    setLoading(true);

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 60000);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: question }),
        signal: ctrl.signal,
      });

      if (!response.ok) {
        push({
          role: "error",
          content: await readError(response),
        });
      } else {
        const data = await response.json();

        push({
          role: "ai",
          content:
            data.response ||
            "I couldn't come up with an answer. Please try again.",
        });
      }
    } catch (error) {
      console.error("Chat error:", error);

      const aborted =
        error instanceof DOMException && error.name === "AbortError";

      push({
        role: "error",
        content: aborted
          ? "The server is taking too long to wake up. Please try again in a few seconds."
          : OFFLINE_MSG,
      });
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-full sm:max-w-[600px] lg:max-w-[680px] h-[92dvh] sm:h-[720px] sm:max-h-[90vh] overflow-hidden rounded-t-[28px] sm:rounded-[28px] border border-indigo-400/20 bg-[#080d1c] shadow-[0_0_80px_rgba(99,102,241,0.2)]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Astha's AI Assistant"
      >
        {/* Header */}
        <div className="relative overflow-hidden shrink-0 bg-gradient-to-br from-[#5b21b6] via-[#4f46e5] to-[#312e81] px-5 py-5">
          <div className="absolute -top-16 -right-10 w-44 h-44 rounded-full bg-purple-400/20 blur-3xl" />
          <div className="absolute -bottom-20 left-10 w-40 h-40 rounded-full bg-indigo-300/20 blur-3xl" />

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 border border-white/20 shadow-lg backdrop-blur-md">
                <span className="text-2xl">🤖</span>
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-[3px] border-indigo-600" />
              </div>

              <div>
                <h2 className="text-white font-bold text-base tracking-wide">
                  Astha's AI Assistant
                </h2>

                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-indigo-100 text-xs">
                    Here to answer your questions
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Close chat"
              className="w-9 h-9 flex items-center justify-center rounded-full text-white/80 bg-white/10 border border-white/10 hover:bg-white/20 hover:text-white transition-all duration-200"
            >
              <span className="text-xl leading-none">×</span>
            </button>
          </div>

          <div className="relative mt-4 flex items-center gap-2 text-[11px] text-indigo-100/80">
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">
              ✨ AI Powered
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">
              Portfolio Assistant
            </span>
          </div>
        </div>

        {/* Chat Messages */}
        <div
          className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-5 bg-gradient-to-b from-[#0b1020] to-[#080d1c] scrollbar-thin scrollbar-thumb-indigo-500/30"
          aria-live="polite"
        >
          {/* Welcome suggestions */}
          {messages.length === 1 && !loading && (
            <div className="mb-6">
              <div className="text-center pt-2 pb-5">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-indigo-400/20 mb-4">
                  <span className="text-3xl">✨</span>
                </div>

                <h3 className="text-white text-lg font-bold">
                  How can I help you?
                </h3>

                <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                  Explore Astha's skills, projects, education
                  <br />
                  and development journey.
                </p>
              </div>

              <p className="text-[10px] uppercase tracking-[2px] font-semibold text-slate-500 mb-3 px-1">
                Try asking
              </p>

              <div className="grid grid-cols-1 gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion.title}
                    onClick={() => sendMessage(suggestion.text)}
                    className="group flex items-center gap-3 w-full text-left p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/70 hover:border-indigo-400/50 hover:bg-indigo-500/10 transition-all duration-200"
                  >
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 text-xl group-hover:scale-110 transition-transform">
                      {suggestion.icon}
                    </span>

                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors">
                        {suggestion.title}
                      </p>

                      <p className="text-[11px] text-slate-500 mt-1">
                        {suggestion.text}
                      </p>
                    </div>

                    <span className="text-slate-600 group-hover:text-indigo-400 transition-colors">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message List */}
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";
            const isError = msg.role === "error";

            return (
              <div
                key={index}
                className={`flex items-end gap-2.5 ${isUser ? "justify-end" : "justify-start"
                  }`}
              >
                {!isUser && (
                  <div
                    className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-xl text-sm border ${isError
                        ? "bg-red-500/10 border-red-500/20"
                        : "bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border-indigo-400/20"
                      }`}
                  >
                    {isError ? "⚠️" : "🤖"}
                  </div>
                )}

                <div
                  className={`max-w-[82%] px-4 py-3 text-[13px] leading-relaxed whitespace-pre-wrap break-words shadow-sm ${isUser
                      ? "rounded-2xl rounded-br-md bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-indigo-950/30"
                      : isError
                        ? "rounded-2xl rounded-bl-md bg-red-950/40 text-red-200 border border-red-900/50"
                        : "rounded-2xl rounded-bl-md bg-slate-800/90 text-slate-200 border border-slate-700/70"
                    }`}
                >
                  {msg.content}
                </div>

                {isUser && (
                  <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-400/20 text-sm">
                    👤
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex items-end gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-400/20 text-sm">
                🤖
              </div>

              <div
                className="flex items-center gap-1.5 px-4 py-4 rounded-2xl rounded-bl-md bg-slate-800 border border-slate-700"
                aria-label="Assistant is typing"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <div className="shrink-0 p-4 bg-[#0c1222] border-t border-slate-800/80">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-800/90 border border-slate-700 focus-within:border-indigo-500/70 focus-within:ring-2 focus-within:ring-indigo-500/10 transition-all duration-200"
          >
            <input
              ref={inputRef}
              type="text"
              maxLength={500}
              placeholder="Ask me anything..."
              aria-label="Type your message"
              className="flex-1 min-w-0 bg-transparent px-3 py-2.5 text-sm text-white placeholder-slate-500 outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-indigo-950/40 hover:scale-105 hover:shadow-indigo-500/20 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </form>

          <div className="flex items-center justify-between px-1 mt-3">
            <p className="text-[10px] text-slate-600">
              Powered by Astha's AI Assistant ✨
            </p>

            <p className="text-[10px] text-slate-600">
              {input.length}/500
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

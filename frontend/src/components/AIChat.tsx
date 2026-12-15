
import { useEffect, useRef, useState } from "react";
import { API_URL, EMAIL } from "../config";
import { RichText } from "./RichText";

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
    icon: "👩‍💻",
    label: "Candidate overview",
    question: "How is the candidate? Give me a quick summary",
  },
  {
    icon: "🧠",
    label: "AI / ML projects",
    question: "Which AI/ML projects has she built?",
  },
  {
    icon: "💼",
    label: "Technical skills",
    question: "What are her technical skills?",
  },
  {
    icon: "🔗",
    label: "GitHub & LinkedIn",
    question: "Give me her GitHub and LinkedIn links",
  },
];

const OFFLINE_MSG =
  `My AI brain isn't connected right now 😴 (the backend is offline). You can still explore the projects below or email Astha directly at ${EMAIL}`;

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
        "Hi 👋 I'm Astha's AI assistant. Ask me about her AI/ML learning, skills, projects, or experience!",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(
        () => inputRef.current?.focus(),
        150
      );

      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  // Close chat with Escape
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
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
    const timer = window.setTimeout(() => ctrl.abort(), 60000);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          history: messages
            .slice(1)
            .filter((m) => m.role !== "error")
            .slice(-6)
            .map((m) => ({
              role: m.role === "ai" ? "assistant" : "user",
              content: m.content,
            })),
        }),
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
      window.clearTimeout(timer);
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center
        bg-slate-950/75 backdrop-blur-md
        p-3 sm:p-5 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative flex h-[min(760px,92vh)] w-full max-w-[480px]
          flex-col overflow-hidden rounded-[28px]
          border border-slate-200 dark:border-white/10
          bg-white dark:bg-[#0D1020]
          shadow-[0_25px_100px_rgba(0,0,0,0.35)]
          dark:shadow-[0_25px_100px_rgba(0,0,0,0.65)]
          animate-in zoom-in-95 duration-200
          transition-colors duration-300"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Astha's AI Portfolio Assistant"
      >

        {/* HEADER */}
        <div className="relative shrink-0 overflow-hidden
          border-b border-white/10
          bg-gradient-to-br from-[#292052] via-[#201B40] to-[#151A35]
          px-5 py-5"
        >
          <div className="absolute -right-12 -top-16 h-44 w-44 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="absolute -bottom-16 left-12 h-32 w-32 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center
                rounded-2xl border border-white/15
                bg-gradient-to-br from-purple-500 to-indigo-600
                text-2xl shadow-lg shadow-purple-950/50"
              >
                ✦
              </div>

              <div>
                <h2 className="text-base font-bold tracking-tight text-white">
                  Astha's AI Assistant
                </h2>

                <p className="mt-1 text-[11px] font-medium tracking-wide text-purple-200/80">
                  HER PERSONAL PORTFOLIO GUIDE
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Close chat"
              className="flex h-9 w-9 items-center justify-center
                rounded-xl border border-white/10 bg-white/5
                text-xl text-slate-300
                transition hover:rotate-90 hover:bg-white/15 hover:text-white"
            >
              ×
            </button>
          </div>

          <div className="relative mt-4 flex items-center gap-2 text-xs text-indigo-100/80">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
            Ask about skills, projects and experience
          </div>
        </div>

        {/* CHAT BODY */}
        <div className="relative flex-1 overflow-y-auto
          bg-slate-50 dark:bg-[#0D1020]
          px-4 py-5 sm:px-5
          transition-colors duration-300"
        >
          <div className="space-y-5">

            {/* Welcome introduction */}
            {messages.length === 1 && (
              <div className="pb-2 pt-3 text-center">
                <div className="mx-auto mb-4 flex h-[68px] w-[68px]
                  items-center justify-center rounded-[24px]
                  border border-purple-400/20
                  bg-gradient-to-br from-purple-500/20 to-indigo-500/20
                  text-4xl shadow-xl shadow-purple-950/10 dark:shadow-purple-950/30"
                >
                  🤖
                </div>

                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Hello, welcome! 👋
                </h3>

                <p className="mx-auto mt-2 max-w-[290px]
                  text-sm leading-6 text-slate-600 dark:text-slate-400"
                >
                  I'm here to help you explore Astha's technical journey.
                  What would you like to know?
                </p>
              </div>
            )}

            {/* Messages */}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-end gap-2.5 ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {msg.role !== "user" && (
                  <div
                    className={`mb-1 flex h-8 w-8 shrink-0
                      items-center justify-center rounded-xl text-sm ${
                      msg.role === "error"
                        ? "bg-red-100 dark:bg-red-500/15 text-red-700 dark:text-red-300"
                        : "border border-purple-400/20 bg-gradient-to-br from-purple-500/30 to-indigo-500/30 text-purple-700 dark:text-purple-200"
                    }`}
                  >
                    {msg.role === "error" ? "!" : "✦"}
                  </div>
                )}

                <div
                  className={`max-w-[84%] rounded-[20px]
                    px-4 py-3 text-[13px] leading-6 shadow-lg ${
                    msg.role === "user"
                      ? "rounded-br-md bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-indigo-950/20"
                      : msg.role === "error"
                        ? "rounded-bl-md border border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200"
                        : "rounded-bl-md border border-slate-200 dark:border-white/[0.07] bg-white dark:bg-[#191D31] text-slate-800 dark:text-slate-200 shadow-slate-200/50 dark:shadow-black/10"
                  }`}
                >
                  {msg.role !== "user" ? (
                    <RichText text={msg.content} />
                  ) : (
                    msg.content
                  )}
                </div>

                {msg.role === "user" && (
                  <div className="mb-1 flex h-8 w-8 shrink-0
                    items-center justify-center rounded-xl
                    bg-slate-200 dark:bg-slate-700
                    text-[10px] font-bold text-slate-700 dark:text-white"
                  >
                    YOU
                  </div>
                )}
              </div>
            ))}

            {/* Suggestion cards */}
            {messages.length === 1 && !loading && (
              <div className="pt-2">
                <p className="mb-3 text-[10px] font-bold uppercase
                  tracking-[0.18em] text-slate-500 dark:text-slate-500"
                >
                  Explore something
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  {SUGGESTIONS.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => sendMessage(item.question)}
                      className="group flex min-h-[88px] flex-col
                        items-start justify-between rounded-2xl
                        border border-slate-200 dark:border-white/[0.08]
                        bg-white dark:bg-white/[0.025]
                        p-3 text-left
                        transition duration-200
                        hover:-translate-y-1
                        hover:border-purple-400/50
                        hover:bg-purple-50 dark:hover:bg-purple-500/[0.08]
                        active:scale-[0.98]"
                    >
                      <span className="text-xl">{item.icon}</span>

                      <span className="flex w-full items-center justify-between
                        gap-1 text-xs font-semibold
                        text-slate-700 dark:text-slate-300
                        group-hover:text-purple-700 dark:group-hover:text-white"
                      >
                        {item.label}

                        <span className="text-purple-500 dark:text-purple-400 transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Typing indicator */}
            {loading && (
              <div className="flex items-end gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center
                  rounded-xl border border-purple-400/20
                  bg-purple-500/20 text-purple-700 dark:text-purple-200"
                >
                  ✦
                </div>

                <div className="flex items-center gap-1.5
                  rounded-2xl rounded-bl-md
                  border border-slate-200 dark:border-white/[0.07]
                  bg-white dark:bg-[#191D31]
                  px-4 py-4"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-500 dark:bg-purple-300" />

                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-500 dark:bg-purple-300 [animation-delay:150ms]" />

                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-500 dark:bg-purple-300 [animation-delay:300ms]" />

                  <span className="ml-2 text-[11px] text-slate-500 dark:text-slate-400">
                    Thinking...
                  </span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>

        {/* INPUT AREA */}
        <div className="shrink-0
          border-t border-slate-200 dark:border-white/[0.08]
          bg-white dark:bg-[#111426]
          px-4 pb-3 pt-4 sm:px-5
          transition-colors duration-300"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <div className="flex items-center gap-2 rounded-2xl
              border border-slate-200 dark:border-white/10
              bg-slate-100 dark:bg-[#1A1E33]
              p-1.5 transition
              focus-within:border-purple-500/50
              focus-within:ring-2 focus-within:ring-purple-500/10"
            >
              <input
                ref={inputRef}
                type="text"
                maxLength={500}
                placeholder="Ask me anything about Astha..."
                aria-label="Ask Astha's AI assistant"
                className="min-w-0 flex-1 bg-transparent
                  px-3 py-2.5 text-sm
                  text-slate-900 dark:text-white
                  outline-none
                  placeholder:text-slate-400 dark:placeholder:text-slate-500"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center
                  justify-center rounded-xl
                  bg-gradient-to-br from-purple-600 to-indigo-600
                  text-lg font-bold text-white
                  shadow-lg shadow-purple-950/20
                  transition hover:scale-105 hover:shadow-purple-900/50
                  active:scale-95
                  disabled:cursor-not-allowed disabled:opacity-40"
              >
                ↑
              </button>
            </div>
          </form>

          <div className="mt-3 flex items-center justify-between gap-2 px-1">
            <span className="text-[10px] text-slate-500 dark:text-slate-500">
              Powered by AI · Astha's Portfolio
            </span>

            <span className="text-[10px] text-slate-500 dark:text-slate-600">
              {input.length}/500
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

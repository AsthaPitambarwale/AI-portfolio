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
  "How is the candidate? Give me a quick summary",
  "Which AI/ML projects has she built?",
  "Give me her GitHub and LinkedIn links",
  "How can I contact her?",
];

const OFFLINE_MSG =
  `My AI brain isn't connected right now 😴 (the backend is offline). You can still explore the projects below or email Astha directly at ${EMAIL}`;

/** Turn any failure into a short, friendly sentence (never raw JSON). */
async function readError(response: Response): Promise<string> {
  try {
    const data = await response.json();
    if (typeof data?.detail === "string") return data.detail;
    if (Array.isArray(data?.detail)) return "Please type a shorter, valid question.";
  } catch {
    /* body was not JSON */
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

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const push = (m: Message) => setMessages((prev) => [...prev, m]);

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
    // Free hosts can take ~30-50s to wake up from sleep, so allow a generous timeout
    const timer = setTimeout(() => ctrl.abort(), 60000);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // the last few messages let the assistant understand follow-ups like "and the second one?"
        body: JSON.stringify({
          message: question,
          history: messages
            .slice(1) // skip the greeting
            .filter((m) => m.role !== "error")
            .slice(-6)
            .map((m) => ({ role: m.role === "ai" ? "assistant" : "user", content: m.content })),
        }),
        signal: ctrl.signal,
      });

      if (!response.ok) {
        push({ role: "error", content: await readError(response) });
      } else {
        const data = await response.json();
        push({ role: "ai", content: data.response || "I couldn't come up with an answer. Please try again." });
      }
    } catch (error) {
      console.error("Chat error:", error);
      const aborted = error instanceof DOMException && error.name === "AbortError";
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
      className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-[600px] max-h-[90vh] bg-slate-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-800"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="AI Assistant"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 flex justify-between items-center">
          <h2 className="font-semibold text-sm tracking-wide">AI Assistant</h2>
          <button onClick={onClose} className="hover:opacity-70 transition" aria-label="Close chat">
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm break-words ${
                msg.role === "user"
                  ? "ml-auto bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
                  : msg.role === "error"
                    ? "bg-red-950/50 text-red-200 border border-red-900/60"
                    : "bg-slate-800 text-slate-200 border border-slate-700"
              }`}
            >
              {msg.role !== "user" ? <RichText text={msg.content} /> : msg.content}
            </div>
          ))}

          {messages.length === 1 && !loading && (
            <div className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs px-3 py-1.5 rounded-full border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/10 transition"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="bg-slate-800 border border-slate-700 px-4 py-3 rounded-2xl w-fit flex gap-1.5" aria-label="Assistant is typing">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-slate-300"
                  style={{ animation: "chat-dot 1.2s infinite", animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-slate-800 flex gap-2 bg-slate-900">
          <input
            ref={inputRef}
            type="text"
            maxLength={500}
            placeholder="Ask about AI/ML, projects, skills..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-full px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition shadow-lg shadow-indigo-900/40 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

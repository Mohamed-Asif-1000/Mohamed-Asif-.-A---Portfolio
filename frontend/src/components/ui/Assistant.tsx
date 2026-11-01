"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { askAssistant, ApiError } from "@/lib/api";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const WELCOME =
  "Hi! Ask me anything about Asif's skills, experience or projects.";

const SUGGESTIONS = [
  "What are your main skills?",
  "Tell me about your recent projects",
  "How can I contact Asif?",
];

function getAssistantErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    const body = error.body;
    if (body && typeof body === "object" && "detail" in body) {
      const detail = (body as { detail?: unknown }).detail;
      if (typeof detail === "string" && detail.trim()) return detail;
    }
    if (error.status === 429) {
      return "Too many questions right now. Please try again later or use the contact form.";
    }
  }
  if (error instanceof DOMException && error.name === "TimeoutError") {
    return "The assistant took too long to respond. Please try again.";
  }
  return "Sorry, the assistant is unavailable right now. Please use the contact form instead.";
}

export default function Assistant() {
  const enabled = process.env.NEXT_PUBLIC_ENABLE_ASSISTANT !== "false";
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: "assistant", content: WELCOME },
  ]);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Keep the latest message in view.
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  // Move focus into the panel when it opens.
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Escape closes the panel and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!enabled) return null;

  async function send(raw: string) {
    const q = raw.trim();
    if (!q || loading) return;

    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, role: "user", content: q },
    ]);
    setQuestion("");
    setLoading(true);
    try {
      const res = await askAssistant(q);
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, role: "assistant", content: res.answer },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId.current++,
          role: "assistant",
          content: getAssistantErrorMessage(error),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void send(question);
  }

  function close() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <>
      {/* Floating toggle button */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        aria-controls="assistant-panel"
        className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg shadow-violet-900/50 transition-all hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      >
        {open ? <X size={22} /> : <Bot size={24} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="assistant-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="AI assistant"
            className="fixed bottom-24 right-6 z-[60] flex h-[28rem] w-[min(22rem,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl border border-violet-600/30 bg-[#0a0f1e] shadow-2xl shadow-violet-900/40"
          >
            <div className="flex items-center justify-between gap-2 border-b border-violet-600/20 bg-[#0d1428]/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <Bot size={18} className="text-violet-400" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">
                  Portfolio Assistant
                </span>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close assistant"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <X size={16} />
              </button>
            </div>

            <div
              ref={listRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              aria-busy={loading}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "ml-auto bg-violet-600 text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  {message.content}
                </div>
              ))}
              {loading && (
                <div className="max-w-[85%] rounded-2xl bg-slate-800 px-3.5 py-2 text-sm text-slate-400">
                  Thinking…
                </div>
              )}
            </div>

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 px-4 pb-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void send(suggestion)}
                    className="rounded-full border border-violet-600/30 bg-violet-600/10 px-3 py-1.5 text-left text-xs text-violet-300 transition-colors hover:border-violet-500/60 hover:bg-violet-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-violet-600/20 p-3"
            >
              <label htmlFor="assistant-input" className="sr-only">
                Your question
              </label>
              <input
                ref={inputRef}
                id="assistant-input"
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={300}
                placeholder="Ask a question…"
                className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#0d1428] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                aria-label="Send question"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white transition-colors hover:bg-violet-500 disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

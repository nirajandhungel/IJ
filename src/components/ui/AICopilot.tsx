import React, { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Minimize2 } from "lucide-react";
import { AI_CHAT_RESPONSES } from "../../data/mockData";
import { cn, sleep } from "../../lib/utils";

interface Msg { role: "user" | "ai"; text: string; }

const SUGGESTIONS = [
  "Show highest aging clients",
  "Which salesperson is below collection target?",
  "Forecast month-end revenue",
  "Compare EBITDA across businesses",
  "Predict collection risk",
];

export default function AICopilot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hi! I'm your BusinessSphere AI assistant. I understand EBITDA, YTD, collections, aging, revenue, targets, NOI, and RevPAR across your 4 businesses." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    setMessages((p) => [...p, { role: "user", text }]);
    setInput("");
    setTyping(true);
    await sleep(900 + Math.random() * 600);
    const key = Object.keys(AI_CHAT_RESPONSES).find((k) => text.toLowerCase().includes(k));
    const reply = AI_CHAT_RESPONSES[key ?? "default"];
    setTyping(false);
    setMessages((p) => [...p, { role: "ai", text: reply }]);
  };

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-modal flex items-center justify-center transition-all hover:scale-105 active:scale-95"
        >
          <Sparkles size={20} />
        </button>
      )}

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-6 right-6 z-40 w-80 h-[440px] bg-white rounded-2xl shadow-modal border border-border flex flex-col overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-blue-200" />
              <span className="text-white font-semibold text-sm">AI Assistant</span>
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse-soft" />
            </div>
            <button onClick={() => setOpen(false)} className="text-blue-200 hover:text-white transition-colors">
              <X size={15} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                {m.role === "ai" && (
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mr-2 mt-0.5">
                    <Sparkles size={11} className="text-blue-600" />
                  </div>
                )}
                <div className={cn(
                  "max-w-[85%] text-xs leading-relaxed rounded-xl px-3 py-2",
                  m.role === "user"
                    ? "bg-blue-600 text-white rounded-tr-sm"
                    : "bg-slate-100 text-slate-700 rounded-tl-sm"
                )}>
                  {m.text.split("**").map((part, idx) =>
                    idx % 2 === 1 ? <strong key={idx}>{part}</strong> : <span key={idx}>{part}</span>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Sparkles size={11} className="text-blue-600" />
                </div>
                <div className="bg-slate-100 rounded-xl rounded-tl-sm px-3 py-2 flex gap-1">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-[10px] bg-blue-50 text-blue-700 px-2 py-1 rounded-full hover:bg-blue-100 transition-colors border border-blue-100"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t border-border px-3 py-2.5 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask about your businesses…"
              className="flex-1 text-xs outline-none text-slate-700 placeholder:text-muted"
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || typing}
              className="w-7 h-7 bg-blue-600 disabled:bg-slate-200 text-white rounded-lg flex items-center justify-center transition-colors hover:bg-blue-700"
            >
              <Send size={12} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

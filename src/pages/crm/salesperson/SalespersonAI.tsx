import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import { SP_AI_RESPONSES } from "../../../data/mockData";
import { sleep } from "../../../lib/utils";

const SUGGESTIONS = [
  "Which clients should I visit today?",
  "Which clients have highest outstanding?",
  "What collections are due this week?",
  "How much more to hit target?",
  "Which clients haven't been visited recently?",
];

export default function SalespersonAI() {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi! I'm your field sales assistant. Ask me about visits, collections, targets, or client priorities." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    setMessages((p) => [...p, { role: "user", text }]);
    setInput("");
    setTyping(true);
    await sleep(700);
    const matchKey = Object.keys(SP_AI_RESPONSES).find((k) => k !== "default" && text.toLowerCase().includes(k));
    const reply = SP_AI_RESPONSES[matchKey ?? "default"];
    setTyping(false);
    setMessages((p) => [...p, { role: "ai", text: reply }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] px-4 pt-4">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={20} className="text-[#000080]" />
        <h1 className="text-xl font-extrabold text-slate-900">Sales AI</h1>
      </div>
      <div className="flex-1 overflow-y-auto space-y-3 pb-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap ${m.role === "user" ? "bg-[#000080] text-white rounded-br-md" : "bg-white border border-slate-200 text-slate-800 rounded-bl-md"}`}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && <div className="text-sm text-slate-400 px-4">Thinking…</div>}
        <div ref={endRef} />
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {SUGGESTIONS.map((s) => (
          <button key={s} onClick={() => send(s)} className="text-xs font-semibold px-3 py-1.5 bg-white border border-slate-200 rounded-full whitespace-nowrap flex-shrink-0">{s}</button>
        ))}
      </div>
      <div className="flex gap-2 pt-2 pb-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="Ask anything…" className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm" />
        <button onClick={() => send(input)} className="w-12 h-12 bg-[#000080] text-white rounded-xl flex items-center justify-center flex-shrink-0"><Send size={18} /></button>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useRef } from "react";
import { Search, Building2, Users, FileText, BarChart3, X } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { BUSINESSES, EMPLOYEES } from "../../data/mockData";
import { cn } from "../../lib/utils";

type Result = {
  id: string;
  type: "business" | "employee" | "page";
  label: string;
  sub: string;
  icon: React.ReactNode;
  action: () => void;
};

export default function CommandPalette() {
  const { commandOpen, setCommandOpen, setPage } = useAppStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
    }
  }, [commandOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      }
      if (e.key === "Escape") setCommandOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [commandOpen]);

  if (!commandOpen) return null;

  const pages: Result[] = [
    { id: "p1", type: "page", label: "Dashboard", sub: "Executive overview", icon: <BarChart3 size={14} />, action: () => { setPage("dashboard"); setCommandOpen(false); } },
    { id: "p2", type: "page", label: "Workforce", sub: "Employee directory", icon: <Users size={14} />, action: () => { setPage("workforce"); setCommandOpen(false); } },
    { id: "p3", type: "page", label: "Reports", sub: "Analytics & exports", icon: <FileText size={14} />, action: () => { setPage("reports"); setCommandOpen(false); } },
    { id: "p4", type: "page", label: "AI Intelligence", sub: "AI insights & predictions", icon: <span>✨</span>, action: () => { setPage("ai"); setCommandOpen(false); } },
  ];

  const bizResults: Result[] = BUSINESSES.map((b) => ({
    id: b.id, type: "business", label: b.name, sub: b.type,
    icon: <Building2 size={14} />,
    action: () => { setPage("business-detail", b.id); setCommandOpen(false); },
  }));

  const empResults: Result[] = EMPLOYEES.slice(0, 8).map((e) => ({
    id: e.id, type: "employee", label: e.name, sub: `${e.role} · ${e.businessName}`,
    icon: <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold flex items-center justify-center">{e.avatar}</div>,
    action: () => { setPage("workforce"); setCommandOpen(false); },
  }));

  const all = [...pages, ...bizResults, ...empResults];
  const filtered = query
    ? all.filter((r) => r.label.toLowerCase().includes(query.toLowerCase()) || r.sub.toLowerCase().includes(query.toLowerCase()))
    : all.slice(0, 10);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setCommandOpen(false)} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-modal border border-border overflow-hidden animate-slide-up">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search size={16} className="text-muted flex-shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search businesses, people, pages…"
            className="flex-1 text-sm outline-none text-slate-800 placeholder:text-muted bg-transparent"
          />
          <button onClick={() => setCommandOpen(false)} className="text-muted hover:text-slate-600">
            <X size={14} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto py-1.5">
          {filtered.length === 0 && (
            <div className="text-center py-8 text-muted text-sm">No results for "{query}"</div>
          )}
          {filtered.map((r) => (
            <button
              key={r.id}
              onClick={r.action}
              className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left"
            >
              <div className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center text-muted flex-shrink-0">
                {r.icon}
              </div>
              <div>
                <div className="text-sm font-medium text-slate-800">{r.label}</div>
                <div className="text-xs text-muted">{r.sub}</div>
              </div>
              <div className={cn(
                "ml-auto text-[10px] px-2 py-0.5 rounded-full font-medium",
                r.type === "business" ? "bg-blue-50 text-blue-600" :
                r.type === "employee" ? "bg-violet-50 text-violet-600" : "bg-slate-100 text-slate-500"
              )}>
                {r.type}
              </div>
            </button>
          ))}
        </div>

        <div className="border-t border-border px-4 py-2 flex gap-4 text-[10px] text-muted">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}

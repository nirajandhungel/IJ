import React, { useState, useEffect, useRef } from "react";
import { Search, Building2, FileText, X, TestTube, Factory, Building, Hotel } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { BUSINESSES, SALESPEOPLE } from "../../data/mockData";
import { cn } from "../../lib/utils";
import { PAGE_TITLES, LAB_NAV, FACTORY_NAV, APARTMENT_NAV, HOTEL_NAV } from "../../config/navigation";
import type { Page } from "../../types";

type Result = {
  id: string;
  type: "business" | "person" | "page";
  label: string;
  sub: string;
  icon: React.ReactNode;
  action: () => void;
};

const BIZ_PAGES: Record<string, Page> = {
  b1: "lab-overview", b2: "factory-overview", b3: "apartment-overview", b4: "hotel-overview",
};

const BIZ_ICONS: Record<string, React.ReactNode> = {
  b1: <TestTube size={14} />, b2: <Factory size={14} />, b3: <Building size={14} />, b4: <Hotel size={14} />,
};

export default function CommandPalette() {
  const { commandOpen, setCommandOpen, setPage } = useAppStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) { 
      setTimeout(() => inputRef.current?.focus(), 50); 
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery(""); 
    }
  }, [commandOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setCommandOpen(!commandOpen); }
      if (e.key === "Escape") setCommandOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [commandOpen, setCommandOpen]);

  if (!commandOpen) return null;

  const navPages: Result[] = (Object.entries(PAGE_TITLES) as [Page, string][]).map(([id, label]) => ({
    id, type: "page", label, sub: "Navigate",
    icon: <FileText size={14} />,
    action: () => { setPage(id); setCommandOpen(false); },
  }));

  const bizResults: Result[] = BUSINESSES.map((b) => ({
    id: b.id, type: "business", label: b.name, sub: b.type,
    icon: BIZ_ICONS[b.id] ?? <Building2 size={14} />,
    action: () => { setPage(BIZ_PAGES[b.id]); setCommandOpen(false); },
  }));

  const subPages: Result[] = [
    ...LAB_NAV.map((n) => ({ id: n.id, type: "page" as const, label: n.label, sub: "Laboratory", icon: <TestTube size={14} />, action: () => { setPage(n.id); setCommandOpen(false); } })),
    ...FACTORY_NAV.slice(1, 4).map((n) => ({ id: n.id, type: "page" as const, label: n.label, sub: "Factory", icon: <Factory size={14} />, action: () => { setPage(n.id); setCommandOpen(false); } })),
    ...APARTMENT_NAV.slice(1, 4).map((n) => ({ id: n.id, type: "page" as const, label: n.label, sub: "Apartments", icon: <Building size={14} />, action: () => { setPage(n.id); setCommandOpen(false); } })),
    ...HOTEL_NAV.slice(1, 3).map((n) => ({ id: n.id, type: "page" as const, label: n.label, sub: "Hotel", icon: <Hotel size={14} />, action: () => { setPage(n.id); setCommandOpen(false); } })),
  ];

  const peopleResults: Result[] = SALESPEOPLE.slice(0, 6).map((sp) => ({
    id: sp.id, type: "person", label: sp.name, sub: `${sp.territory} · Lab`,
    icon: <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold flex items-center justify-center">{sp.avatar}</div>,
    action: () => { setPage("lab-team"); setCommandOpen(false); },
  }));

  const all = [...navPages.slice(0, 8), ...bizResults, ...subPages, ...peopleResults];
  const filtered = query
    ? all.filter((r) => r.label.toLowerCase().includes(query.toLowerCase()) || r.sub.toLowerCase().includes(query.toLowerCase()))
    : all.slice(0, 12);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setCommandOpen(false)} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-modal border border-border overflow-hidden animate-slide-up">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search size={16} className="text-muted flex-shrink-0" />
          <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search businesses, pages, team…" className="flex-1 text-sm outline-none text-slate-800 placeholder:text-muted bg-transparent" />
          <button onClick={() => setCommandOpen(false)} className="text-muted hover:text-slate-600"><X size={14} /></button>
        </div>
        <div className="max-h-80 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-muted">No results for "{query}"</div>
          ) : filtered.map((r) => (
            <button key={r.id + r.label} onClick={r.action} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">{r.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-800 truncate">{r.label}</div>
                <div className="text-xs text-muted truncate">{r.sub}</div>
              </div>
              <span className={cn("text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded", r.type === "business" ? "bg-blue-50 text-blue-600" : r.type === "person" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500")}>{r.type}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

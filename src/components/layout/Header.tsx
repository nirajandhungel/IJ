import React from "react";
import { Search, Bell, ChevronDown, Command } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";
import { PAGE_TITLES } from "../../config/navigation";
import { ROLE_PROFILES } from "../../config/roles";

export default function Header() {
  const { currentUser, setRole, setCommandOpen, currentPage, unreadCount, setPage } = useAppStore();
  const [roleOpen, setRoleOpen] = React.useState(false);

  return (
    <header className="h-14 bg-[#eab308] border-b border-[#ca8a04] flex items-center px-5 gap-4 sticky top-0 z-30 shadow-sm">
      <div className="flex-1">
        <h1 className="text-sm font-bold text-slate-900">{PAGE_TITLES[currentPage] ?? "BusinessSphere"}</h1>
      </div>
      <button onClick={() => setCommandOpen(true)} className="hidden md:flex items-center gap-2 px-3 py-1.5 text-xs text-slate-800 bg-white/20 border border-slate-900/10 rounded-lg hover:bg-white/30 transition-colors">
        <Search size={13} /><span>Search anything</span>
        <kbd className="flex items-center gap-0.5 ml-1 bg-white/40 px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-800 font-medium"><Command size={9} />K</kbd>
      </button>
      <button onClick={() => setPage("ops-notifications")} className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/20 text-slate-900 transition-colors">
        <Bell size={16} />
        {unreadCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />}
      </button>
      <div className="relative">
        <button onClick={() => setRoleOpen(!roleOpen)} className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/20 border border-slate-900/10 hover:bg-white/40 transition-colors text-xs font-semibold text-slate-900">
          <div className={cn("w-2 h-2 rounded-full flex-shrink-0 shadow-sm", currentUser.color)} />
          <span className="hidden sm:block max-w-40 truncate">{currentUser.name} · {currentUser.title}</span>
          <ChevronDown size={12} />
        </button>
        {roleOpen && (
          <div className="absolute right-0 top-10 w-72 bg-white border border-border rounded-xl shadow-modal z-50 py-1.5 animate-slide-up max-h-80 overflow-y-auto">
            <div className="px-3 py-1.5 text-[10px] font-semibold text-muted uppercase tracking-wider">Switch View</div>
            {ROLE_PROFILES.map((p) => (
              <button
                key={p.userId}
                onClick={() => { setRole(p.role, p.userId); setRoleOpen(false); }}
                className={cn("w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-slate-50 transition-colors text-left", currentUser.userId === p.userId ? "bg-blue-50 text-blue-700" : "text-slate-700")}
              >
                <div className={cn("w-2 h-2 rounded-full flex-shrink-0", p.color)} />
                <div className="min-w-0">
                  <div className="font-medium truncate">{p.name}</div>
                  <div className="text-[10px] text-slate-500 truncate">{p.title}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      {roleOpen && <div className="fixed inset-0 z-40" onClick={() => setRoleOpen(false)} />}
    </header>
  );
}

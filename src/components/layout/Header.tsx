import React from "react";
import { Search, Bell, ChevronDown, Command } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn, roleLabel } from "../../lib/utils";

type Role = "owner" | "gm" | "manager" | "staff";

const ROLES: { value: Role; label: string; color: string }[] = [
  { value: "owner", label: "Rabindra Shrestha · Owner", color: "bg-amber-500" },
  { value: "gm", label: "Adarsha Shrestha · Group Manager", color: "bg-violet-500" },
  { value: "manager", label: "Binod Karmacharya · Manager", color: "bg-blue-500" },
  { value: "staff", label: "Hari Bhandari · Staff", color: "bg-emerald-500" },
];

const PAGE_TITLES: Record<string, string> = {
  dashboard: "Executive Dashboard",
  businesses: "Business Portfolio",
  "business-detail": "Business Overview",
  workforce: "Workforce Management",
  tasks: "Task Management",
  dataentry: "Data Entry Centre",
  kpi: "KPI & Targets",
  reports: "Report Centre",
  whatsapp: "WhatsApp Automation",
  ai: "AI Intelligence",
  notifications: "Notifications",
  settings: "Settings",
};

export default function Header() {
  const { currentRole, setRole, setCommandOpen, currentPage, unreadCount, setPage } = useAppStore();
  const [roleOpen, setRoleOpen] = React.useState(false);

  const currentRoleObj = ROLES.find((r) => r.value === currentRole)!;

  return (
    <header className="h-14 bg-[#eab308] border-b border-[#ca8a04] flex items-center px-5 gap-4 sticky top-0 z-30 shadow-sm">
      <div className="flex-1">
        <h1 className="text-sm font-bold text-slate-900">{PAGE_TITLES[currentPage] ?? "BusinessSphere"}</h1>
      </div>

      {/* CMD+K */}
      <button
        onClick={() => setCommandOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 text-xs text-slate-800 bg-white/20 border border-slate-900/10 rounded-lg hover:bg-white/30 transition-colors"
      >
        <Search size={13} />
        <span>Search anything</span>
        <kbd className="flex items-center gap-0.5 ml-1 bg-white/40 px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-800 font-medium">
          <Command size={9} />K
        </kbd>
      </button>

      {/* Notification bell */}
      <button
        onClick={() => setPage("notifications")}
        className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/20 text-slate-900 transition-colors"
      >
        <Bell size={16} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        )}
      </button>

      {/* Role switcher */}
      <div className="relative">
        <button
          onClick={() => setRoleOpen(!roleOpen)}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/20 border border-slate-900/10 hover:bg-white/40 transition-colors text-xs font-semibold text-slate-900"
        >
          <div className={cn("w-2 h-2 rounded-full flex-shrink-0 shadow-sm", currentRoleObj.color)} />
          <span className="hidden sm:block max-w-36 truncate">{currentRoleObj.label}</span>
          <ChevronDown size={12} className="text-slate-800" />
        </button>

        {roleOpen && (
          <div className="absolute right-0 top-10 w-64 bg-white border border-border rounded-xl shadow-modal z-50 py-1.5 animate-slide-up">
            <div className="px-3 py-1.5 text-[10px] font-semibold text-muted uppercase tracking-wider">Switch View</div>
            {ROLES.map((r) => (
              <button
                key={r.value}
                onClick={() => { setRole(r.value); setRoleOpen(false); }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-slate-50 transition-colors text-left",
                  currentRole === r.value ? "bg-blue-50 text-blue-700" : "text-slate-700"
                )}
              >
                <div className={cn("w-2 h-2 rounded-full flex-shrink-0", r.color)} />
                {r.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {roleOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setRoleOpen(false)} />
      )}
    </header>
  );
}

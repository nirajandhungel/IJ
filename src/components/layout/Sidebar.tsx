import React from "react";
import {
  LayoutDashboard, Building2, Users, CheckSquare, ClipboardList,
  BarChart3, FileText, MessageCircle, Sparkles, Bell, Settings,
  ChevronLeft, ChevronRight, Zap,
} from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn, roleLabel } from "../../lib/utils";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "businesses", label: "Businesses", icon: Building2 },
  { id: "workforce", label: "Workforce", icon: Users },
  { id: "tasks", label: "Tasks", icon: CheckSquare },
  { id: "dataentry", label: "Data Entry", icon: ClipboardList },
  { id: "kpi", label: "KPI Centre", icon: BarChart3 },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "whatsapp", label: "WhatsApp Auto", icon: MessageCircle },
  { id: "ai", label: "AI Intelligence", icon: Sparkles },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

const ROLE_COLORS: Record<string, string> = {
  owner: "bg-amber-500",
  gm: "bg-violet-500",
  manager: "bg-blue-500",
  staff: "bg-emerald-500",
};

export default function Sidebar() {
  const { currentPage, currentRole, setPage, sidebarOpen, setSidebarOpen, unreadCount } = useAppStore();

  return (
    <aside
      className={cn(
        "flex flex-col h-screen sticky top-0 transition-all duration-300 ease-in-out flex-shrink-0",
        sidebarOpen ? "w-64" : "w-16"
      )}
      style={{ background: "#000080" }}
    >
      {/* Logo */}
      <div className="flex items-center justify-center h-20 border-b border-[#000066]">
        {sidebarOpen ? (
          <div className="flex flex-col items-start w-full px-5">
            <div className="text-white font-extrabold text-2xl tracking-tight leading-none mb-1.5 drop-shadow-sm">
              BusinessSphere
            </div>
            <div className="text-amber-400 text-[11px] font-bold tracking-widest uppercase">
              Intelligence Platform
            </div>
          </div>
        ) : (
          <div className="text-amber-400 font-extrabold text-2xl drop-shadow-sm">BS</div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 overflow-y-auto space-y-0.5">
        {NAV.filter(({ id }) => {
          if (currentRole === "staff") {
            return ["dashboard", "tasks", "dataentry", "notifications", "settings"].includes(id);
          }
          if (currentRole === "manager") {
            return ["dashboard", "workforce", "tasks", "dataentry", "reports", "notifications", "settings"].includes(id);
          }
          return true;
        }).map(({ id, label, icon: Icon }) => {
          const isActive = currentPage === id;
          const showBadge = id === "notifications" && unreadCount > 0;
          return (
            <button
              key={id}
              onClick={() => setPage(id as any)}
              title={!sidebarOpen ? label : undefined}
              className={cn(
                "sidebar-item w-full text-left",
                isActive && "active"
              )}
            >
              <Icon size={18} className={cn("flex-shrink-0", isActive ? "text-slate-900" : "text-slate-400 group-hover:text-slate-200")} />
              {sidebarOpen && (
                <span className="flex-1 truncate tracking-wide">{label}</span>
              )}
              {showBadge && sidebarOpen && (
                <span className="ml-auto bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
              {showBadge && !sidebarOpen && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Role pill */}
      {sidebarOpen && (
        <div className="px-3 py-2 mx-2 mb-3 rounded-lg bg-[#000066] border border-[#000040]">
          <div className="flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full flex-shrink-0", ROLE_COLORS[currentRole])} />
            <div className="overflow-hidden">
              <div className="text-slate-300 text-xs font-medium truncate">
                {currentRole === "owner" ? "Rabindra Shrestha" : currentRole === "gm" ? "Adarsha Shrestha" : currentRole === "manager" ? "Binod Karmacharya" : "Hari Bhandari"}
              </div>
              <div className="text-slate-500 text-[10px]">{roleLabel(currentRole)}</div>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="flex items-center justify-center py-3 border-t border-[#000066] text-slate-400 hover:text-white transition-colors"
      >
        {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </aside>
  );
}

import React, { useState } from "react";
import {
  LayoutDashboard, Building2, ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  Users, TrendingUp, Wallet, ClipboardList, Sparkles, BarChart2
} from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";
import { BUSINESS_NAV_GROUPS, SIDEBAR_NAV } from "../../config/navigation";
import type { Page, CrmView } from "../../types";
import { getBusinessIdFromPage } from "../../config/navigation";
import { getDefaultPageForRole, getNavForRole } from "../../config/roles";

const SALESPERSON_LAB_PAGES = new Set<Page>([
  "lab-sales", "lab-collections", "lab-aging", "lab-clients", "lab-targets", "lab-tasks",
]);

export default function Sidebar() {
  const {
    currentPage, currentRole, currentUser, assignedBusinessId,
    setPage, sidebarOpen, setSidebarOpen,
    unreadCount, expandedBusiness, setExpandedBusiness,
    expandedGroups, toggleGroup, crmView, setCrmView,
  } = useAppStore();
  const [businessesOpen, setBusinessesOpen] = useState(true);

  const homePage = getDefaultPageForRole(currentRole) as Page;
  const nav = getNavForRole(currentRole, assignedBusinessId);
  const activeBusinessId = getBusinessIdFromPage(currentPage);
  
  const isHomeActive = currentRole === "salesperson" 
    ? (currentPage === "salesperson-dashboard" && crmView === "home")
    : (currentPage === homePage || (currentRole === "owner" && currentPage === "dashboard") || (currentRole === "gm" && currentPage === "dashboard"));

  const visibleBusinesses = currentRole === "salesperson" ? [] : BUSINESS_NAV_GROUPS.filter((g) => nav.showBusinesses.includes(g.id));
  const dashboardLabel = currentRole === "salesperson" ? "My Dashboard"
    : currentRole === "manager" ? "Manager Dashboard"
    : currentRole === "staff" ? "Operations"
    : "Dashboard";

  return (
    <aside className={cn("flex flex-col h-screen sticky top-0 transition-all duration-300 ease-in-out flex-shrink-0 z-50", sidebarOpen ? "w-64" : "w-16")} style={{ background: "#000080" }}>
      <div className="flex items-center justify-center h-20 border-b border-[#000066]">
        {sidebarOpen ? (
          <div className="flex flex-col items-start w-full px-5">
            <div className="text-white font-extrabold text-2xl tracking-tight leading-none mb-1.5 drop-shadow-sm">BusinessSphere</div>
            <div className="text-amber-400 text-[11px] font-bold tracking-widest uppercase">Executive Platform</div>
          </div>
        ) : (
          <div className="text-amber-400 font-extrabold text-2xl drop-shadow-sm">BS</div>
        )}
      </div>

      <nav className="flex-1 py-3 px-2 overflow-y-auto space-y-1 custom-scrollbar">
        <button
          onClick={() => {
            setPage(homePage);
            if (currentRole === "salesperson") setCrmView("home");
          }}
          title={!sidebarOpen ? dashboardLabel : undefined}
          className={cn("sidebar-item w-full text-left", isHomeActive && "active")}
        >
          <LayoutDashboard size={18} className={cn("flex-shrink-0", isHomeActive ? "text-amber-400" : "text-slate-300")} />
          {sidebarOpen && <span className="flex-1 truncate tracking-wide text-white">{dashboardLabel}</span>}
        </button>

        {currentRole === "salesperson" && (
          <div className="pt-2 mb-2">
            <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {sidebarOpen ? "CRM Actions" : "CRM"}
            </div>
            {[
              { id: "clients", label: "My Clients", icon: Users },
              { id: "add-sale", label: "Add Sale", icon: TrendingUp },
              { id: "add-collection", label: "Add Collection", icon: Wallet },
              { id: "visit", label: "Visit Report", icon: ClipboardList },
              { id: "performance", label: "Performance", icon: BarChart2 },
            ].map(({ id, label, icon: Icon }) => {
              const isActive = crmView === id && currentPage === "salesperson-dashboard";
              return (
                <button
                  key={id}
                  onClick={() => {
                    setPage("salesperson-dashboard");
                    setCrmView(id as CrmView);
                  }}
                  title={!sidebarOpen ? label : undefined}
                  className={cn("sidebar-item w-full text-left", isActive && "active")}
                >
                  <Icon size={18} className={cn("flex-shrink-0", isActive ? "text-amber-400" : "text-slate-300")} />
                  {sidebarOpen && <span className="flex-1 truncate tracking-wide text-white">{label}</span>}
                </button>
              );
            })}
          </div>
        )}

        {visibleBusinesses.length > 0 && (
          <div className="pt-2">
            {visibleBusinesses.map(({ id, label, icon: BizIcon, items }) => {
              const filteredItems = currentRole === "salesperson"
                ? items.filter((i) => SALESPERSON_LAB_PAGES.has(i.id))
                : items;
              const isBizExpanded = expandedBusiness === id;
              return (
                <div key={id} className="mb-1">
                  <button
                    onClick={() => {
                      if (!sidebarOpen) setSidebarOpen(true);
                      if (isBizExpanded) {
                        setExpandedBusiness(null);
                      } else {
                        setExpandedBusiness(id);
                        if (activeBusinessId !== id) setPage(filteredItems[0]?.id ?? items[0].id);
                      }
                    }}
                    className={cn(
                      "sidebar-item w-full text-left group",
                      activeBusinessId === id && "active"
                    )}
                  >
                    <BizIcon size={18} className={cn("flex-shrink-0", activeBusinessId === id ? "text-amber-400" : "text-slate-300 group-hover:text-amber-400")} />
                    {sidebarOpen && (
                      <>
                        <span className="flex-1 truncate tracking-wide text-slate-300 group-hover:text-white">{label}</span>
                        {isBizExpanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                      </>
                    )}
                  </button>
                  {sidebarOpen && isBizExpanded && (
                    <div className="ml-[26px] mt-1 mb-2 space-y-1 border-l-2 border-[#000040] pl-2 pr-3">
                      {filteredItems.map(({ id: pageId, label: tabLabel }) => (
                        <button key={pageId} onClick={() => setPage(pageId)} className={cn("flex items-center w-full py-2 rounded-r-lg text-sm font-medium transition-colors", currentPage === pageId ? "bg-[#000040] text-amber-400 border-l-[3px] border-amber-400 -ml-[10px] pl-[13px] shadow-sm" : "text-slate-300 hover:bg-[#000040]/50 hover:text-white border-l-[3px] border-transparent -ml-[10px] pl-[13px]")}>
                          {tabLabel}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {SIDEBAR_NAV.map((group) => {
          const visibleItems = group.items.filter((item) => {
            if (group.id === "operations") return nav.showOps.includes(item.id);
            if (group.id === "intelligence") return nav.showIntel;
            return currentRole === "owner" || currentRole === "gm";
          });
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.id} className="pt-2">
              {sidebarOpen && group.collapsible && (
                <button onClick={() => toggleGroup(group.id)} className="flex items-center gap-2 w-full px-4 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-200">
                  {group.label}
                  {expandedGroups[group.id] ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
              )}
              {(!group.collapsible || expandedGroups[group.id] || !sidebarOpen) &&
                visibleItems.map(({ id, label, icon: Icon }) => {
                  const isActive = currentPage === id;
                  const showBadge = id === "ops-notifications" && unreadCount > 0;
                  return (
                    <button key={id} onClick={() => setPage(id)} title={!sidebarOpen ? label : undefined} className={cn("sidebar-item w-full text-left relative", isActive && "active")}>
                      {Icon && <Icon size={18} className={cn("flex-shrink-0", isActive ? "text-amber-400" : "text-slate-300")} />}
                      {sidebarOpen && <span className="flex-1 truncate tracking-wide">{label}</span>}
                      {showBadge && sidebarOpen && <span className="ml-auto bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{unreadCount}</span>}
                    </button>
                  );
                })}
            </div>
          );
        })}
      </nav>

      {sidebarOpen && (
        <div className="px-3 py-2 mx-2 mb-3 rounded-lg bg-[#000066] border border-[#000040]">
          <div className="flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full flex-shrink-0", currentUser.color)} />
            <div className="overflow-hidden">
              <div className="text-slate-300 text-xs font-medium truncate">{currentUser.name}</div>
              <div className="text-slate-400 text-[10px] truncate">{currentUser.title}</div>
            </div>
          </div>
        </div>
      )}

      <button onClick={() => setSidebarOpen(!sidebarOpen)} className="flex items-center justify-center py-3 border-t border-[#000066] text-slate-400 hover:text-white transition-colors">
        {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </aside>
  );
}

import React from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import CommandPalette from "./components/ui/CommandPalette";
import AICopilot from "./components/ui/AICopilot";
import { useAppStore } from "./store/useAppStore";
import { cn } from "./lib/utils";

import Dashboard from "./pages/dashboard/Dashboard";
import Businesses from "./pages/businesses/Businesses";
import BusinessDetail from "./pages/businesses/BusinessDetail";
import Workforce from "./pages/workforce/Workforce";
import Tasks from "./pages/tasks/Tasks";
import DataEntry from "./pages/dataentry/DataEntry";
import KPI from "./pages/kpi/KPI";
import Reports from "./pages/reports/Reports";
import AIIntelligence from "./pages/ai/AIIntelligence";
import WhatsApp from "./pages/whatsapp/WhatsApp";
import Notifications from "./pages/notifications/Notifications";
import Settings from "./pages/settings/Settings";

const PAGE_MAP: Record<string, React.ReactNode> = {
  dashboard: <Dashboard />,
  businesses: <Businesses />,
  "business-detail": <BusinessDetail />,
  workforce: <Workforce />,
  tasks: <Tasks />,
  dataentry: <DataEntry />,
  kpi: <KPI />,
  reports: <Reports />,
  ai: <AIIntelligence />,
  whatsapp: <WhatsApp />,
  notifications: <Notifications />,
  settings: <Settings />,
};

export default function App() {
  const currentPage = useAppStore((s) => s.currentPage);

  return (
    <div className="flex h-screen bg-bg overflow-hidden font-sans">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />
        <main className={cn(
          "flex-1 overflow-y-auto flex flex-col relative",
          (currentPage === "tasks" || currentPage === "ai") ? "bg-slate-950" : "bg-bg"
        )}>
          {PAGE_MAP[currentPage] ?? <Dashboard />}
        </main>
      </div>
      <CommandPalette />
      <AICopilot />
    </div>
  );
}

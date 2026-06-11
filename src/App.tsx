import React from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import CommandPalette from "./components/ui/CommandPalette";
import AICopilot from "./components/ui/AICopilot";
import PageRouter from "./pages/PageRouter";
import { useAppStore } from "./store/useAppStore";
import { cn } from "./lib/utils";

export default function App() {
  const { currentPage, currentRole } = useAppStore();
  const isSalespersonCrm = currentRole === "salesperson" && currentPage === "salesperson-dashboard";
  const darkBg = currentPage === "ops-tasks" || currentPage === "intel-ai";



  return (
    <div className="flex h-screen bg-bg overflow-hidden font-sans">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />
        <main className={cn("flex-1 overflow-y-auto flex flex-col relative", darkBg ? "bg-slate-950" : "bg-bg")}>
          <PageRouter />
        </main>
      </div>
      <CommandPalette />
      {currentRole !== "salesperson" && <AICopilot />}
    </div>
  );
}

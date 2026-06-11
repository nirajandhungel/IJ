import React from "react";
import { Home, Users, BarChart3, Sparkles } from "lucide-react";
import type { CrmView } from "../../types";
import { cn } from "../../lib/utils";

const NAV: { id: CrmView; label: string; icon: React.ReactNode }[] = [
  { id: "home", label: "Today", icon: <Home size={20} /> },
  { id: "clients", label: "Clients", icon: <Users size={20} /> },
  { id: "performance", label: "Stats", icon: <BarChart3 size={20} /> },
  { id: "ai", label: "AI", icon: <Sparkles size={20} /> },
];

interface MobileBottomNavProps {
  active: CrmView;
  onChange: (view: CrmView) => void;
}

export default function MobileBottomNav({ active, onChange }: MobileBottomNavProps) {
  const isActive = (id: CrmView) => active === id || (id === "clients" && active === "client");

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 safe-area-pb md:hidden">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {NAV.map(({ id, label, icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors",
              isActive(id) ? "text-[#000080]" : "text-slate-400"
            )}
          >
            {icon}
            <span className="text-[10px] font-semibold">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

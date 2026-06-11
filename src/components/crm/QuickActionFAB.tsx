import React, { useState } from "react";
import { Plus, X, UserPlus, Receipt, Wallet, MapPin, Bell } from "lucide-react";
import { cn } from "../../lib/utils";

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

interface QuickActionFABProps {
  actions: QuickAction[];
  onAction: (id: string) => void;
}

export default function QuickActionFAB({ actions, onAction }: QuickActionFABProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6">
      {open && (
        <div className="absolute bottom-16 right-0 space-y-2 mb-2 animate-fade-in">
          {actions.map((a) => (
            <button
              key={a.id}
              onClick={() => { onAction(a.id); setOpen(false); }}
              className="flex items-center gap-3 pl-4 pr-5 py-3 bg-white border border-slate-200 rounded-full shadow-lg hover:shadow-xl transition-all whitespace-nowrap"
            >
              <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-white", a.color)}>{a.icon}</div>
              <span className="text-sm font-semibold text-slate-800">{a.label}</span>
            </button>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white transition-all active:scale-95",
          open ? "bg-slate-700 rotate-45" : "bg-[#000080] hover:bg-[#000066]"
        )}
      >
        {open ? <X size={24} /> : <Plus size={24} />}
      </button>
    </div>
  );
}

export const SP_QUICK_ACTIONS: QuickAction[] = [
  { id: "add-sale", label: "Add Sale", icon: <Receipt size={18} />, color: "bg-blue-600" },
  { id: "add-collection", label: "Add Collection", icon: <Wallet size={18} />, color: "bg-emerald-600" },
  { id: "visit", label: "Visit Report", icon: <MapPin size={18} />, color: "bg-violet-600" },
  { id: "followup", label: "Create Follow-up", icon: <Bell size={18} />, color: "bg-amber-600" },
  { id: "add-client", label: "Add Client", icon: <UserPlus size={18} />, color: "bg-slate-600" },
];

import React from "react";
import { ChevronRight, MapPin, Calendar } from "lucide-react";
import type { LabClient } from "../../types";
import { fmtNPR, cn } from "../../lib/utils";
import RiskBadge from "./RiskBadge";

interface ClientCardProps {
  client: LabClient;
  onClick?: () => void;
  compact?: boolean;
}

export default function ClientCard({ client, onClick, compact }: ClientCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md hover:border-[#000080]/20 transition-all active:scale-[0.99]",
        compact && "p-3"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="font-bold text-slate-900 truncate">{client.name}</div>
          <div className="text-xs text-slate-500 capitalize mt-0.5">{client.type} · {client.city}</div>
        </div>
        <RiskBadge level={client.riskLevel} />
      </div>
      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <div>
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Outstanding</div>
          <div className={cn("font-bold", client.outstanding > 0 ? "text-red-600" : "text-emerald-600")}>
            {client.outstanding ? fmtNPR(client.outstanding, true) : "Clear"}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Collection Due</div>
          <div className="font-semibold text-slate-700">{client.nextFollowupDate ?? "—"}</div>
        </div>
      </div>
      {!compact && (
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
          <span className="flex items-center gap-1"><MapPin size={11} /> Last visit: {client.lastVisitDate ?? "—"}</span>
          <span className="flex items-center gap-1"><Calendar size={11} /> Next: {client.nextFollowupDate ?? "—"}</span>
          <ChevronRight size={14} className="text-slate-400" />
        </div>
      )}
    </button>
  );
}

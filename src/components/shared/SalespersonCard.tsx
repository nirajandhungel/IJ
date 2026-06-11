import React from "react";
import type { Salesperson } from "../../types";
import { fmtNPR, cn } from "../../lib/utils";
import TargetProgressBar from "./TargetProgressBar";

interface SalespersonCardProps {
  person: Salesperson;
  rank?: number;
}

export default function SalespersonCard({ person, rank }: SalespersonCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3 mb-3">
        {rank !== undefined && (
          <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",
            rank === 1 ? "bg-amber-100 text-amber-700" : rank === 2 ? "bg-slate-200 text-slate-700" : rank === 3 ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-500"
          )}>#{rank}</div>
        )}
        <div className="w-10 h-10 rounded-full bg-[#000080] text-white flex items-center justify-center text-sm font-bold flex-shrink-0">{person.avatar}</div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-slate-900 truncate">{person.name}</div>
          <div className="text-xs text-slate-500">{person.territory}</div>
        </div>
        <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", person.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500")}>{person.status}</span>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
        <div><span className="text-slate-500 text-xs">Sales</span><div className="font-bold">{fmtNPR(person.monthlyRevenue, true)}</div></div>
        <div><span className="text-slate-500 text-xs">Collection</span><div className="font-bold text-emerald-700">{fmtNPR(person.monthlyCollection, true)}</div></div>
        <div><span className="text-slate-500 text-xs">Clients</span><div className="font-bold">{person.clientCount}</div></div>
        <div><span className="text-slate-500 text-xs">Outstanding</span><div className="font-bold text-red-600">{fmtNPR(person.outstandingBalance, true)}</div></div>
      </div>
      <div className="space-y-2">
        <TargetProgressBar label="Sales Target" current={person.monthlyRevenue} target={person.monthlySalesTarget} pct={person.salesAchievementPct} formatValue={(n) => fmtNPR(n, true)} />
        <TargetProgressBar label="Collection Target" current={person.monthlyCollection} target={person.monthlyCollectionTarget} pct={person.collectionAchievementPct} formatValue={(n) => fmtNPR(n, true)} />
      </div>
    </div>
  );
}

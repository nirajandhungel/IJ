import React from "react";
import { TrendingUp, TrendingDown, Users, ArrowRight } from "lucide-react";
import type { Business } from "../../types";
import { fmtNPR, pct, cn } from "../../lib/utils";
import { useAppStore } from "../../store/useAppStore";

interface BusinessCardProps {
  business: Business;
  compact?: boolean;
}

export default function BusinessCard({ business: b, compact }: BusinessCardProps) {
  const setPage = useAppStore((s) => s.setPage);
  const profitMargin = pct(b.profit, b.revenue);
  const targetPct = pct(b.revenue, b.target);

  return (
    <div
      className="card p-5 hover:shadow-elevated transition-all cursor-pointer group"
      onClick={() => setPage("business-detail", b.id)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ backgroundColor: `${b.color}15` }}
          >
            {b.icon}
          </div>
          <div>
            <div className="font-semibold text-slate-800 text-sm leading-tight">{b.name}</div>
            <div className="text-xs text-muted mt-0.5">{b.type} · {b.city}</div>
          </div>
        </div>
        <span className={cn(
          "flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full",
          b.growth >= 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
        )}>
          {b.growth >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {b.growth > 0 ? "+" : ""}{b.growth}%
        </span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div>
          <div className="text-[10px] text-muted uppercase tracking-wide mb-0.5">Revenue</div>
          <div className="text-sm font-bold text-slate-800">{fmtNPR(b.revenue, true)}</div>
        </div>
        <div>
          <div className="text-[10px] text-muted uppercase tracking-wide mb-0.5">Profit</div>
          <div className="text-sm font-bold text-emerald-600">{fmtNPR(b.profit, true)}</div>
        </div>
        <div>
          <div className="text-[10px] text-muted uppercase tracking-wide mb-0.5">Margin</div>
          <div className="text-sm font-bold text-slate-800">{profitMargin}%</div>
        </div>
      </div>

      {/* Target progress */}
      <div className="mb-4">
        <div className="flex justify-between text-[10px] text-muted mb-1.5">
          <span>Monthly Target</span>
          <span>{targetPct}% of {fmtNPR(b.target, true)}</span>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${Math.min(targetPct, 100)}%`, backgroundColor: targetPct >= 100 ? "#22C55E" : b.color }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Users size={12} />
          <span>{b.staff} staff</span>
        </div>
        <span className="text-xs text-blue-600 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          View details <ArrowRight size={11} />
        </span>
      </div>
    </div>
  );
}

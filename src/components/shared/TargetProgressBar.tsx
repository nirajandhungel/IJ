import React from "react";
import { cn } from "../../lib/utils";

interface TargetProgressBarProps {
  label: string;
  current: number;
  target: number;
  pct: number;
  formatValue?: (n: number) => string;
}

export default function TargetProgressBar({ label, current, target, pct, formatValue }: TargetProgressBarProps) {
  const barColor = pct >= 100 ? "bg-emerald-500" : pct >= 80 ? "bg-amber-500" : "bg-red-500";
  const fmt = formatValue ?? ((n: number) => n.toLocaleString());

  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="font-semibold text-slate-600">{label}</span>
        <span className={cn("font-bold", pct >= 100 ? "text-emerald-600" : pct >= 80 ? "text-amber-600" : "text-red-600")}>{pct}%</span>
      </div>
      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full transition-all", barColor)} style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>
      <div className="flex justify-between text-[10px] text-slate-400 mt-1">
        <span>{fmt(current)}</span>
        <span>Target: {fmt(target)}</span>
      </div>
    </div>
  );
}

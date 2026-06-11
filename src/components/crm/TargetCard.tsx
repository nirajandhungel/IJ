import React from "react";
import TargetProgressBar from "../shared/TargetProgressBar";
import { fmtNPR } from "../../lib/utils";

interface TargetCardProps {
  label: string;
  current: number;
  target: number;
  pct: number;
  sub?: string;
}

export default function TargetCard({ label, current, target, pct, sub }: TargetCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{label}</div>
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-lg font-extrabold text-slate-900">{fmtNPR(current, true)}</span>
        <span className="text-xs text-slate-500">/ {fmtNPR(target, true)}</span>
      </div>
      <TargetProgressBar label="" current={current} target={target} pct={pct} formatValue={(n) => fmtNPR(n, true)} />
      {sub && <div className="text-[10px] text-slate-400 mt-2">{sub}</div>}
    </div>
  );
}

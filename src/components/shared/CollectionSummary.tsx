import React from "react";
import { fmtNPR, pct } from "../../lib/utils";
import TargetProgressBar from "./TargetProgressBar";

interface CollectionSummaryProps {
  target: number;
  achieved: number;
  outstanding: number;
  label?: string;
}

export default function CollectionSummary({ target, achieved, outstanding, label = "Collection Performance" }: CollectionSummaryProps) {
  const achievementPct = pct(achieved, target);
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">{label}</div>
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <div className="text-xs text-slate-500 font-medium">Target</div>
          <div className="text-lg font-extrabold text-slate-900">{fmtNPR(target, true)}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500 font-medium">Collected</div>
          <div className="text-lg font-extrabold text-emerald-700">{fmtNPR(achieved, true)}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500 font-medium">Outstanding</div>
          <div className="text-lg font-extrabold text-red-600">{fmtNPR(outstanding, true)}</div>
        </div>
      </div>
      <TargetProgressBar label="Collection Achievement" current={achieved} target={target} pct={achievementPct} />
    </div>
  );
}

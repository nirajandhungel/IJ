import React from "react";
import { fmtNPR } from "../../lib/utils";

interface AgingWidgetProps {
  current: number;
  days30: number;
  days60: number;
  days90: number;
  compact?: boolean;
}

const BUCKETS = [
  { key: "current", label: "Current", color: "bg-emerald-500" },
  { key: "days30", label: "30d", color: "bg-yellow-400" },
  { key: "days60", label: "60d", color: "bg-orange-400" },
  { key: "days90", label: "90d+", color: "bg-red-500" },
] as const;

export default function AgingWidget({ current, days30, days60, days90, compact }: AgingWidgetProps) {
  const values = { current, days30, days60, days90 };
  const total = current + days30 + days60 + days90;
  if (total === 0) return <span className="text-slate-400 text-xs">—</span>;

  if (compact) {
    return (
      <div className="flex h-2 rounded-full overflow-hidden w-full max-w-[120px]">
        {BUCKETS.map((b) => {
          const v = values[b.key === "days90" ? "days90" : b.key === "days60" ? "days60" : b.key === "days30" ? "days30" : "current"];
          return v > 0 ? <div key={b.key} className={b.color} style={{ width: `${(v / total) * 100}%` }} /> : null;
        })}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex h-3 rounded-full overflow-hidden">
        {BUCKETS.map((b) => {
          const v = values[b.key === "days90" ? "days90" : b.key === "days60" ? "days60" : b.key === "days30" ? "days30" : "current"];
          return v > 0 ? <div key={b.key} className={b.color} style={{ width: `${(v / total) * 100}%` }} title={`${b.label}: ${fmtNPR(v, true)}`} /> : null;
        })}
      </div>
      <div className="flex justify-between text-[10px] text-slate-500">
        {BUCKETS.map((b) => {
          const v = values[b.key === "days90" ? "days90" : b.key === "days60" ? "days60" : b.key === "days30" ? "days30" : "current"];
          return <span key={b.key}>{b.label}: {fmtNPR(v, true)}</span>;
        })}
      </div>
    </div>
  );
}

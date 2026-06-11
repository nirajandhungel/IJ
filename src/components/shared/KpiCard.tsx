import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../../lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  sub?: string;
  growth?: number;
  icon?: React.ReactNode;
  color?: string;
  alert?: boolean;
}

export default function KpiCard({ label, value, sub, growth, icon, color = "#000080", alert }: KpiCardProps) {
  return (
    <div className={cn(
      "bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow",
      alert ? "border-red-200 bg-red-50/30" : "border-slate-200"
    )}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</span>
        {icon && (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}12` }}>
            <div style={{ color }}>{icon}</div>
          </div>
        )}
      </div>
      <div className="text-2xl font-extrabold tracking-tight" style={{ color }}>{value}</div>
      <div className="flex items-center gap-2 mt-1">
        {growth !== undefined && (
          <span className={cn("flex items-center gap-0.5 text-xs font-semibold", growth >= 0 ? "text-emerald-600" : "text-red-500")}>
            {growth >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(growth)}%
          </span>
        )}
        {sub && <span className="text-xs text-slate-500">{sub}</span>}
      </div>
    </div>
  );
}

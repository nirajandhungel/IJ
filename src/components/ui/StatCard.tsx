import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../../lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  growth?: number;
  icon?: React.ReactNode;
  color?: string;
  loading?: boolean;
}

export default function StatCard({ label, value, sub, growth, icon, color = "#2563EB", loading }: StatCardProps) {
  if (loading) {
    return (
      <div className="card p-5">
        <div className="skeleton h-3 w-24 rounded mb-4" />
        <div className="skeleton h-7 w-32 rounded mb-2" />
        <div className="skeleton h-3 w-20 rounded" />
      </div>
    );
  }

  return (
    <div className="card p-5 hover:shadow-elevated transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <span className="stat-label">{label}</span>
        {icon && (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}15` }}>
            <div style={{ color }}>{icon}</div>
          </div>
        )}
      </div>
      <div className="stat-value mb-1">{value}</div>
      <div className="flex items-center gap-2">
        {growth !== undefined && (
          <span className={cn("flex items-center gap-0.5 text-xs font-medium", growth >= 0 ? "text-emerald-600" : "text-red-500")}>
            {growth >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(growth)}%
          </span>
        )}
        {sub && <span className="text-xs text-muted">{sub}</span>}
      </div>
    </div>
  );
}

import React from "react";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import type { Business } from "../../types";
import { useAppStore } from "../../store/useAppStore";
import { fmtNPR, pct, cn, businessTypeLabel } from "../../lib/utils";
import KpiCard from "./KpiCard";
import HotelBanner from "./HotelBanner";

interface BusinessPageShellProps {
  business: Business;
  children: React.ReactNode;
  kpis?: { label: string; value: string; color?: string; alert?: boolean }[];
  readOnly?: boolean;
}

export default function BusinessPageShell({ business, children, kpis, readOnly }: BusinessPageShellProps) {
  const { currentRole, setPage, currentPage } = useAppStore();
  const isOverview = currentPage.endsWith("-overview");
  const defaultKpis = kpis ?? [
    { label: "Monthly Revenue", value: fmtNPR(business.revenue, true) },
    { label: "Monthly Profit", value: fmtNPR(business.profit, true) },
    { label: "EBITDA", value: fmtNPR(business.ebitda, true) },
    { label: "Collection Achievement", value: `${pct(business.collectionAchieved, business.collectionTarget)}%`, alert: pct(business.collectionAchieved, business.collectionTarget) < 85 },
  ];

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      {readOnly && <HotelBanner />}
      {isOverview && (
        <>
          <div className="flex items-start gap-4">
            {(currentRole === "owner" || currentRole === "gm") && (
              <button onClick={() => setPage("dashboard")} className="mt-1 w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-white transition-colors flex-shrink-0">
                <ArrowLeft size={14} />
              </button>
            )}
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm border border-slate-200 bg-white">{business.icon}</div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#000080] tracking-tight">{business.name}</h2>
                  <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{businessTypeLabel(business.type)} · {business.city}</div>
                </div>
              </div>
            </div>
            <span className={cn("flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-full border", business.growth >= 0 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-red-50 text-red-700 border-red-200")}>
              {business.growth >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {business.growth > 0 ? "+" : ""}{business.growth}% YTD
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {defaultKpis.map((k) => <KpiCard key={k.label} label={k.label} value={k.value} color={k.color ?? "#000080"} alert={k.alert} />)}
          </div>
        </>
      )}
      <div className={cn("bg-white rounded-2xl border border-slate-200 p-5 shadow-sm", isOverview ? "min-h-[400px]" : "min-h-[calc(100vh-3rem)]")}>{children}</div>
    </div>
  );
}

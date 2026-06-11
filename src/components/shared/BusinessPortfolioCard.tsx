import React from "react";
import type { Business } from "../../types";
import { fmtNPR, pct, businessTypeLabel } from "../../lib/utils";
import { AlertTriangle, CheckSquare, Target } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import type { Page } from "../../types";

const PAGE_MAP: Record<string, Page> = {
  laboratory: "lab-overview",
  factory: "factory-overview",
  apartment: "apartment-overview",
  hotel: "hotel-overview",
};

interface BusinessPortfolioCardProps {
  business: Business;
}

export default function BusinessPortfolioCard({ business }: BusinessPortfolioCardProps) {
  const setPage = useAppStore((s) => s.setPage);
  const collectionPct = pct(business.collectionAchieved, business.collectionTarget);
  const salesPct = pct(business.revenue, business.revenueTarget);

  return (
    <button
      onClick={() => setPage(PAGE_MAP[business.type])}
      className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:shadow-lg hover:border-[#000080]/30 transition-all w-full"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl border border-slate-200" style={{ backgroundColor: `${business.color}10` }}>
          {business.icon}
        </div>
        <div>
          <div className="font-extrabold text-slate-900">{business.name}</div>
          <div className="text-xs font-semibold text-slate-500 uppercase">{businessTypeLabel(business.type)}</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
        <div><div className="text-xs text-slate-500">Revenue</div><div className="font-bold text-[#000080]">{fmtNPR(business.revenue, true)}</div></div>
        <div><div className="text-xs text-slate-500">Profit</div><div className="font-bold text-emerald-700">{fmtNPR(business.profit, true)}</div></div>
        <div><div className="text-xs text-slate-500">Collection</div><div className="font-bold">{collectionPct}%</div></div>
        <div><div className="text-xs text-slate-500">Target</div><div className="font-bold">{salesPct}%</div></div>
      </div>
      <div className="flex items-center gap-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
        <span className="flex items-center gap-1"><CheckSquare size={12} />{business.openTasks} tasks</span>
        {business.criticalAlerts > 0 && (
          <span className="flex items-center gap-1 text-red-600 font-semibold"><AlertTriangle size={12} />{business.criticalAlerts} alerts</span>
        )}
        <span className="flex items-center gap-1 ml-auto"><Target size={12} />{salesPct}%</span>
      </div>
    </button>
  );
}

import React from "react";
import { useAppStore } from "../../../store/useAppStore";
import { SALESPEOPLE } from "../../../data/mockData";
import { fmtNPR, cn } from "../../../lib/utils";
import PerformanceChart from "../../../components/crm/PerformanceChart";

export default function SalespersonPerformance() {
  const { currentUser } = useAppStore();
  const spId = currentUser.salespersonId ?? "sp1";
  const sp = SALESPEOPLE.find((s) => s.id === spId)!;
  const ranked = [...SALESPEOPLE].sort((a, b) => b.monthlyCollection - a.monthlyCollection);
  const myRank = ranked.findIndex((s) => s.id === spId) + 1;
  const collectionRatio = sp.monthlyRevenue > 0 ? Math.round((sp.monthlyCollection / sp.monthlyRevenue) * 100) : 0;
  const gapToTarget = Math.max(0, sp.monthlyCollectionTarget - sp.monthlyCollection);

  const chartData = [
    { label: "Jan", sales: 980000,  collection: 820000 },
    { label: "Feb", sales: 1050000, collection: 880000 },
    { label: "Mar", sales: 920000,  collection: 750000 },
    { label: "Apr", sales: 1100000, collection: 900000 },
    { label: "May", sales: 1080000, collection: 850000 },
    { label: "Jun", sales: sp.monthlyRevenue, collection: sp.monthlyCollection },
  ];

  const revPct = Math.min(Math.round((sp.monthlyRevenue / sp.monthlySalesTarget) * 100), 100);
  const colPct = Math.min(Math.round((sp.monthlyCollection / sp.monthlyCollectionTarget) * 100), 100);

  const stats = [
    { label: "Monthly Sales",      value: fmtNPR(sp.monthlyRevenue, true) },
    { label: "Monthly Collection", value: fmtNPR(sp.monthlyCollection, true) },
    { label: "Collection Ratio",   value: `${collectionRatio}%` },
    { label: "Outstanding",        value: fmtNPR(sp.outstandingBalance, true), alert: true },
    { label: "Clients",            value: String(sp.clientCount) },
    { label: "Team Rank",          value: `#${myRank} of ${SALESPEOPLE.length}` },
  ];

  return (
    <div className="p-6 space-y-6 animate-fade-in bg-slate-50 min-h-full">

      {/* Page Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Salesperson · June 2026</div>
          <h1 className="text-base font-bold text-slate-900">My Performance</h1>
        </div>
        <div className="text-xs text-slate-500">Rank #{myRank} of {SALESPEOPLE.length}</div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map((k) => (
          <div key={k.label} className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">{k.label}</div>
            <div className={cn("text-lg font-bold", k.alert ? "text-red-600" : "text-slate-900")}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Targets + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Target Achievement */}
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Target Achievement</div>

          {/* Sales Target */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Sales Target</span>
              <span className={cn("text-xs font-bold px-2 py-0.5 rounded border", revPct >= 100 ? "bg-slate-50 text-slate-700 border-slate-200" : revPct >= 80 ? "bg-slate-50 text-slate-600 border-slate-200" : "bg-red-50 text-red-700 border-red-200")}>
                {revPct}%
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-lg font-bold text-slate-900">{fmtNPR(sp.monthlyRevenue, true)}</span>
              <span className="text-sm text-slate-400">/ {fmtNPR(sp.monthlySalesTarget, true)}</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className={cn("h-full rounded-full transition-all", revPct < 80 ? "bg-red-400" : "bg-[#000080]")} style={{ width: `${revPct}%` }} />
            </div>
          </div>

          {/* Collection Target */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Collection Target</span>
              <span className={cn("text-xs font-bold px-2 py-0.5 rounded border", colPct >= 100 ? "bg-slate-50 text-slate-700 border-slate-200" : colPct >= 80 ? "bg-slate-50 text-slate-600 border-slate-200" : "bg-red-50 text-red-700 border-red-200")}>
                {colPct}%
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-lg font-bold text-slate-900">{fmtNPR(sp.monthlyCollection, true)}</span>
              <span className="text-sm text-slate-400">/ {fmtNPR(sp.monthlyCollectionTarget, true)}</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className={cn("h-full rounded-full transition-all", colPct < 80 ? "bg-red-400" : "bg-[#000080]")} style={{ width: `${colPct}%` }} />
            </div>
            {gapToTarget > 0 && (
              <div className="text-xs text-slate-400 mt-1.5">Need {fmtNPR(gapToTarget, true)} more to hit target</div>
            )}
          </div>
        </div>

        {/* 6-Month Chart */}
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">6-Month Trend</div>
          <PerformanceChart data={chartData} />
        </div>
      </div>

      {/* Team Ranking */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-100">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Team Ranking</div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Rank</th>
              <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Salesperson</th>
              <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Territory</th>
              <th className="px-4 py-2.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Collection</th>
              <th className="px-4 py-2.5 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Achievement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ranked.map((s, i) => (
              <tr key={s.id} className={cn("hover:bg-slate-50/50", s.id === spId && "bg-slate-50")}>
                <td className="px-4 py-3 text-slate-500 font-medium">#{i + 1}</td>
                <td className="px-4 py-3">
                  <span className={cn("font-medium", s.id === spId ? "text-[#000080]" : "text-slate-800")}>
                    {s.name}{s.id === spId && <span className="ml-1.5 text-[10px] font-semibold text-slate-400 uppercase">(You)</span>}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-400 text-xs">{s.territory}</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-800">{fmtNPR(s.monthlyCollection, true)}</td>
                <td className="px-4 py-3 text-center">
                  <span className={cn("text-xs font-semibold", s.collectionAchievementPct >= 95 ? "text-slate-800" : s.collectionAchievementPct >= 80 ? "text-slate-600" : "text-red-600")}>
                    {s.collectionAchievementPct}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

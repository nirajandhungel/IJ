import React from "react";
import { BUSINESSES } from "../../data/mockData";
import { FACTORY_SALESPEOPLE } from "../../data/factoryMockData";
import { getMonthlyProduction } from "../../data/factoryMockData";
import { fmtNPR, cn } from "../../lib/utils";

const BIZ = BUSINESSES.find(b => b.id === "b2")!;

function pct(a: number, b: number) {
  return b === 0 ? 0 : Math.min(Math.round((a / b) * 100), 100);
}

interface TargetMetricProps {
  label: string;
  current: number;
  target: number;
  formatValue?: (n: number) => string;
}

function TargetMetric({ label, current, target, formatValue }: TargetMetricProps) {
  const fmt = formatValue ?? ((n: number) => n.toLocaleString());
  const p = pct(current, target);
  const isLow = p < 80;
  const isHigh = p >= 100;

  return (
    <div className="border border-slate-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded border ${isHigh ? "bg-slate-50 text-slate-700 border-slate-200" : isLow ? "bg-red-50 text-red-700 border-red-200" : "bg-slate-50 text-slate-600 border-slate-200"}`}>
          {p}%
        </span>
      </div>
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-xl font-bold text-slate-900">{fmt(current)}</span>
        <span className="text-sm text-slate-400">/ {fmt(target)}</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", isLow ? "bg-red-400" : "bg-[#000080]")}
          style={{ width: `${p}%` }}
        />
      </div>
      <div className="text-xs text-slate-400 mt-1.5">
        Remaining: {fmt(Math.max(0, target - current))}
      </div>
    </div>
  );
}

export default function FacTargets() {
  const monthly = getMonthlyProduction();
  const thisMonth = monthly[monthly.length - 1];
  const productionTarget = 400;

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-full animate-fade-in">

      {/* Page Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Factory · June 2026</div>
          <h2 className="text-base font-bold text-slate-900">Targets &amp; Achievement</h2>
        </div>
        <div className="text-xs text-slate-400">Month-to-date performance</div>
      </div>

      {/* Business Targets */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="px-5 py-3 border-b border-slate-100">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Business Targets</div>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <TargetMetric label="Revenue" current={BIZ.revenue} target={BIZ.revenueTarget} formatValue={n => fmtNPR(n, true)} />
          <TargetMetric label="Collections" current={BIZ.collectionAchieved} target={BIZ.collectionTarget} formatValue={n => fmtNPR(n, true)} />
          <TargetMetric label="Production (MT)" current={thisMonth.produced} target={productionTarget} formatValue={n => `${n} MT`} />
        </div>
      </div>

      {/* Salesperson Targets */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="px-5 py-3 border-b border-slate-100">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Salesperson Targets</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Salesperson</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Region</th>
                <th className="px-4 py-2.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Sales Target</th>
                <th className="px-4 py-2.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Achieved</th>
                <th className="px-4 py-2.5 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-32">Sales %</th>
                <th className="px-4 py-2.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Coll. Target</th>
                <th className="px-4 py-2.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Collected</th>
                <th className="px-4 py-2.5 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-32">Coll. %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FACTORY_SALESPEOPLE.map(sp => {
                const sPct = pct(sp.salesAchieved, sp.salesTarget);
                const cPct = pct(sp.collectionAchieved, sp.collectionTarget);
                return (
                  <tr key={sp.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-medium text-slate-800">{sp.name}</td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{sp.region}</td>
                    <td className="px-4 py-3 text-right text-slate-500">{fmtNPR(sp.salesTarget, true)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-800">{fmtNPR(sp.salesAchieved, true)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={cn("h-full rounded-full", sPct >= 100 ? "bg-[#000080]" : sPct >= 80 ? "bg-slate-500" : "bg-red-400")}
                            style={{ width: `${sPct}%` }}
                          />
                        </div>
                        <span className={cn("text-xs font-semibold w-8 text-right", sPct >= 100 ? "text-slate-800" : sPct >= 80 ? "text-slate-600" : "text-red-600")}>
                          {sPct}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-slate-500">{fmtNPR(sp.collectionTarget, true)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-800">{fmtNPR(sp.collectionAchieved, true)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={cn("h-full rounded-full", cPct >= 100 ? "bg-[#000080]" : cPct >= 80 ? "bg-slate-500" : "bg-red-400")}
                            style={{ width: `${cPct}%` }}
                          />
                        </div>
                        <span className={cn("text-xs font-semibold w-8 text-right", cPct >= 100 ? "text-slate-800" : cPct >= 80 ? "text-slate-600" : "text-red-600")}>
                          {cPct}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

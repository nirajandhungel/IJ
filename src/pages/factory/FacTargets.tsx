import React from "react";
import { BUSINESSES } from "../../data/mockData";
import { FACTORY_SALESPEOPLE } from "../../data/factoryMockData";
import { PRODUCTION_RECORDS, getMonthlyProduction } from "../../data/factoryMockData";
import { fmtNPR, cn } from "../../lib/utils";

const BIZ = BUSINESSES.find(b => b.id === "b2")!;

function ProgressRow({ label, current, target, fmt = (n: number) => fmtNPR(n, true) }: { label: string; current: number; target: number; fmt?: (n: number) => string }) {
  const pct = Math.min(Math.round((current / target) * 100), 100);
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-600 font-medium">{label}</span>
        <span className="text-slate-500">{fmt(current)} / {fmt(target)}</span>
        <span className={cn("font-bold", pct >= 100 ? "text-emerald-600" : pct >= 80 ? "text-amber-600" : "text-red-600")}>{pct}%</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-3">
        <div className={cn("h-3 rounded-full transition-all", pct >= 100 ? "bg-emerald-500" : pct >= 80 ? "bg-amber-400" : "bg-red-400")}
          style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function FacTargets() {
  const monthly = getMonthlyProduction();
  const thisMonth = monthly[monthly.length - 1];
  const productionTarget = 400; // MT

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Targets &amp; Achievements</h2>
        <p className="text-sm text-slate-500">Monthly targets for revenue, production and collections — team and individual</p>
      </div>

      {/* Business Targets */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">
          Business Targets — June 2026
        </div>
        <div className="space-y-5">
          <ProgressRow label="Revenue" current={BIZ.revenue} target={BIZ.revenueTarget} />
          <ProgressRow label="Collections" current={BIZ.collectionAchieved} target={BIZ.collectionTarget} />
          <ProgressRow label="Production (MT)" current={thisMonth.produced} target={productionTarget} fmt={n => `${n} MT`} />
        </div>
      </div>

      {/* Salesperson Targets */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">
          Salesperson Targets — June 2026
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#000080] text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Salesperson</th>
                <th className="px-4 py-3 text-left">Region</th>
                <th className="px-4 py-3 text-right">Sales Target</th>
                <th className="px-4 py-3 text-right">Achieved</th>
                <th className="px-4 py-3 text-center w-40">Sales Progress</th>
                <th className="px-4 py-3 text-right">Coll. Target</th>
                <th className="px-4 py-3 text-right">Collected</th>
                <th className="px-4 py-3 text-center w-40">Coll. Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FACTORY_SALESPEOPLE.map(sp => {
                const sPct = Math.min(Math.round((sp.salesAchieved / sp.salesTarget) * 100), 100);
                const cPct = Math.min(Math.round((sp.collectionAchieved / sp.collectionTarget) * 100), 100);
                return (
                  <tr key={sp.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{sp.name}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{sp.region}</td>
                    <td className="px-4 py-3 text-right text-slate-500">{fmtNPR(sp.salesTarget, true)}</td>
                    <td className="px-4 py-3 text-right font-bold text-[#000080]">{fmtNPR(sp.salesAchieved, true)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-2">
                          <div className={cn("h-2 rounded-full", sPct >= 100 ? "bg-emerald-500" : sPct >= 80 ? "bg-amber-400" : "bg-red-400")} style={{ width: `${sPct}%` }} />
                        </div>
                        <span className={cn("text-xs font-bold w-8", sPct >= 100 ? "text-emerald-600" : sPct >= 80 ? "text-amber-600" : "text-red-600")}>{sPct}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-slate-500">{fmtNPR(sp.collectionTarget, true)}</td>
                    <td className="px-4 py-3 text-right font-bold text-emerald-700">{fmtNPR(sp.collectionAchieved, true)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-2">
                          <div className={cn("h-2 rounded-full", cPct >= 100 ? "bg-emerald-500" : cPct >= 80 ? "bg-amber-400" : "bg-red-400")} style={{ width: `${cPct}%` }} />
                        </div>
                        <span className={cn("text-xs font-bold w-8", cPct >= 100 ? "text-emerald-600" : cPct >= 80 ? "text-amber-600" : "text-red-600")}>{cPct}%</span>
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

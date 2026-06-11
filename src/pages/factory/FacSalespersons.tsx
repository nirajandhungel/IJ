import React, { useState } from "react";
import { FACTORY_SALESPEOPLE, FACTORY_CLIENTS, FACTORY_INVOICES } from "../../data/factoryMockData";
import { fmtNPR, cn } from "../../lib/utils";

export default function FacSalespersons() {
  const [sortBy, setSortBy] = useState<"sales" | "collections" | "outstanding">("sales");

  const sorted = [...FACTORY_SALESPEOPLE].sort((a, b) => {
    if (sortBy === "sales") return b.salesAchieved - a.salesAchieved;
    if (sortBy === "collections") return b.collectionAchieved - a.collectionAchieved;
    return b.outstanding - a.outstanding;
  });

  const totalSales = FACTORY_SALESPEOPLE.reduce((s, sp) => s + sp.salesAchieved, 0);
  const totalCollections = FACTORY_SALESPEOPLE.reduce((s, sp) => s + sp.collectionAchieved, 0);
  const totalOutstanding = FACTORY_SALESPEOPLE.reduce((s, sp) => s + sp.outstanding, 0);

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Salesperson Analytics</h2>
        <p className="text-sm text-slate-500">Individual performance: sales, collections, targets and client portfolio</p>
      </div>

      {/* Team KPIs */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Team Sales (June)", value: fmtNPR(totalSales, true) },
          { label: "Team Collections", value: fmtNPR(totalCollections, true) },
          { label: "Team Outstanding", value: fmtNPR(totalOutstanding, true) },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-xl border border-slate-200 px-4 py-3">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{k.label}</div>
            <div className="text-2xl font-extrabold text-[#000080]">{k.value}</div>
          </div>
        ))}
      </div>

      {/* Sort controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex items-center gap-2">
        <span className="text-xs text-slate-500 font-semibold">Sort by:</span>
        {(["sales", "collections", "outstanding"] as const).map(s => (
          <button key={s} onClick={() => setSortBy(s)}
            className={cn("px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-colors",
              sortBy === s ? "bg-[#000080] text-white border-[#000080]" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
            )}>
            {s}
          </button>
        ))}
      </div>

      {/* Salesperson Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {sorted.map((sp, idx) => {
          const salesPct = Math.round((sp.salesAchieved / sp.salesTarget) * 100);
          const collPct = Math.round((sp.collectionAchieved / sp.collectionTarget) * 100);
          const myClients = FACTORY_CLIENTS.filter(c => c.assignedSalespersonId === sp.id);
          const myInvoices = FACTORY_INVOICES.filter(i => i.salespersonId === sp.id);
          const collEff = sp.salesAchieved > 0 ? Math.round((sp.collectionAchieved / sp.salesAchieved) * 100) : 0;

          return (
            <div key={sp.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Card header */}
              <div className="bg-[#000080] px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-extrabold text-white flex-shrink-0">
                  {sp.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-white">{sp.name}</div>
                  <div className="text-xs text-blue-200">{sp.region}</div>
                </div>
                {idx === 0 && sortBy === "sales" && (
                  <span className="text-[10px] font-bold bg-white/20 text-white px-2 py-0.5 rounded border border-white/30">Top Performer</span>
                )}
              </div>

              <div className="p-4 space-y-3">
                {/* Stats grid */}
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { label: "Clients", value: sp.clientCount },
                    { label: "Orders", value: sp.activeOrders },
                    { label: "Coll. Eff.", value: `${collEff}%` },
                    { label: "Invoices", value: myInvoices.length },
                  ].map(s => (
                    <div key={s.label} className="bg-slate-50 rounded-lg p-2">
                      <div className="text-base font-extrabold text-[#000080]">{s.value}</div>
                      <div className="text-[10px] text-slate-400">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Sales progress */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Sales: {fmtNPR(sp.salesAchieved, true)} / {fmtNPR(sp.salesTarget, true)}</span>
                    <span className={cn("font-bold", salesPct >= 100 ? "text-emerald-600" : salesPct >= 80 ? "text-amber-600" : "text-red-600")}>{salesPct}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={cn("h-2 rounded-full", salesPct >= 100 ? "bg-emerald-500" : salesPct >= 80 ? "bg-amber-400" : "bg-red-400")}
                      style={{ width: `${Math.min(salesPct, 100)}%` }} />
                  </div>
                </div>

                {/* Collection progress */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Collections: {fmtNPR(sp.collectionAchieved, true)} / {fmtNPR(sp.collectionTarget, true)}</span>
                    <span className={cn("font-bold", collPct >= 100 ? "text-emerald-600" : collPct >= 80 ? "text-amber-600" : "text-red-600")}>{collPct}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={cn("h-2 rounded-full", collPct >= 100 ? "bg-emerald-500" : collPct >= 80 ? "bg-amber-400" : "bg-red-400")}
                      style={{ width: `${Math.min(collPct, 100)}%` }} />
                  </div>
                </div>

                {/* Outstanding */}
                <div className="flex justify-between text-xs pt-2 border-t border-slate-100">
                  <span className="text-slate-500">Outstanding Balance</span>
                  <span className={cn("font-bold", sp.outstanding > 500000 ? "text-red-600" : "text-amber-600")}>{fmtNPR(sp.outstanding, true)}</span>
                </div>

                {/* Client list */}
                <div>
                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">Assigned Clients</div>
                  <div className="space-y-1">
                    {myClients.map(c => (
                      <div key={c.id} className="flex justify-between text-xs text-slate-600">
                        <span className="truncate">{c.name}</span>
                        <span className={cn("font-semibold ml-2", c.outstanding > 0 ? "text-red-600" : "text-emerald-600")}>
                          {c.outstanding > 0 ? fmtNPR(c.outstanding, true) + " due" : "Cleared"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-slate-400 pt-1">{sp.phone}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-4 pt-4 pb-2 border-b border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Performance Leaderboard</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#000080] text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-2 text-left">#</th>
                <th className="px-4 py-2 text-left">Salesperson</th>
                <th className="px-4 py-2 text-left">Region</th>
                <th className="px-4 py-2 text-right">Sales</th>
                <th className="px-4 py-2 text-right">Collections</th>
                <th className="px-4 py-2 text-right">Outstanding</th>
                <th className="px-4 py-2 text-center">Sales %</th>
                <th className="px-4 py-2 text-center">Coll. %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.map((sp, idx) => {
                const salesPct = Math.round((sp.salesAchieved / sp.salesTarget) * 100);
                const collPct = Math.round((sp.collectionAchieved / sp.collectionTarget) * 100);
                return (
                  <tr key={sp.id} className="hover:bg-slate-50">
                    <td className="px-4 py-2 font-bold text-slate-400">#{idx + 1}</td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600">{sp.avatar}</div>
                        <span className="font-semibold text-slate-800">{sp.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-xs text-slate-500">{sp.region}</td>
                    <td className="px-4 py-2 text-right font-bold text-[#000080]">{fmtNPR(sp.salesAchieved, true)}</td>
                    <td className="px-4 py-2 text-right text-emerald-700 font-semibold">{fmtNPR(sp.collectionAchieved, true)}</td>
                    <td className="px-4 py-2 text-right text-red-600 font-semibold">{fmtNPR(sp.outstanding, true)}</td>
                    <td className="px-4 py-2 text-center">
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded", salesPct >= 100 ? "bg-emerald-100 text-emerald-700" : salesPct >= 80 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700")}>
                        {salesPct}%
                      </span>
                    </td>
                    <td className="px-4 py-2 text-center">
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded", collPct >= 100 ? "bg-emerald-100 text-emerald-700" : collPct >= 80 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700")}>
                        {collPct}%
                      </span>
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

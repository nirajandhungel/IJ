import React from "react";
import { BUSINESSES, MONTHLY_DATA } from "../../data/mockData";
import { FACTORY_INVOICES, FACTORY_CLIENTS } from "../../data/factoryMockData";
import { fmtNPR, cn } from "../../lib/utils";

const BIZ = BUSINESSES.find(b => b.id === "b2")!;

export default function FacRevenue() {
  const monthly = MONTHLY_DATA.b2;
  const maxRevenue = Math.max(...monthly.map(m => m.revenue));

  // Revenue by product (from orders)
  const revenueByProduct: Record<string, number> = {};
  FACTORY_INVOICES.forEach(i => {
    revenueByProduct[i.product] = (revenueByProduct[i.product] ?? 0) + i.amount;
  });
  const byProduct = Object.entries(revenueByProduct).map(([p, v]) => ({ p, v })).sort((a, b) => b.v - a.v);
  const maxProd = byProduct[0]?.v ?? 1;

  // Revenue by client
  const topClients = FACTORY_CLIENTS.sort((a, b) => b.totalRevenue - a.totalRevenue);

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Revenue</h2>
        <p className="text-sm text-slate-500">Monthly revenue trend, product breakdown and client revenue analysis</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "June Revenue", value: fmtNPR(BIZ.revenue, true) },
          { label: "YTD Revenue", value: fmtNPR(BIZ.ytdRevenue, true) },
          { label: "Revenue Target", value: fmtNPR(BIZ.revenueTarget, true) },
          { label: "Achievement", value: `${Math.round((BIZ.revenue / BIZ.revenueTarget) * 100)}%` },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-xl border border-slate-200 px-4 py-3">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{k.label}</div>
            <div className="text-2xl font-extrabold text-[#000080]">{k.value}</div>
          </div>
        ))}
      </div>

      {/* Monthly trend chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">
          Monthly Revenue vs Collections vs Expenses (Jan–Jun)
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-2 text-left">Month</th>
                <th className="px-4 py-2 text-right">Revenue</th>
                <th className="px-4 py-2 text-right">Collections</th>
                <th className="px-4 py-2 text-right">Expenses</th>
                <th className="px-4 py-2 text-right">Profit</th>
                <th className="px-4 py-2 text-right">Target</th>
                <th className="px-4 py-2 text-left w-40">Achievement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {monthly.map(m => {
                const pct = Math.round((m.revenue / m.target) * 100);
                return (
                  <tr key={m.month} className="hover:bg-slate-50">
                    <td className="px-4 py-2 font-semibold text-slate-800">{m.month}</td>
                    <td className="px-4 py-2 text-right font-bold text-[#000080]">{fmtNPR(m.revenue, true)}</td>
                    <td className="px-4 py-2 text-right text-emerald-700">{fmtNPR(m.collections, true)}</td>
                    <td className="px-4 py-2 text-right text-red-600">{fmtNPR(m.expenses, true)}</td>
                    <td className="px-4 py-2 text-right text-slate-700 font-semibold">{fmtNPR(m.profit, true)}</td>
                    <td className="px-4 py-2 text-right text-slate-400">{fmtNPR(m.target, true)}</td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-2">
                          <div className={cn("h-2 rounded-full", pct >= 100 ? "bg-emerald-500" : pct >= 85 ? "bg-amber-400" : "bg-red-400")}
                            style={{ width: `${Math.min(pct, 100)}%` }} />
                        </div>
                        <span className="text-xs font-bold text-slate-600 w-8">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Revenue by product + by client */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
            Revenue by Product
          </div>
          <div className="space-y-3">
            {byProduct.map(({ p, v }) => (
              <div key={p} className="flex items-center gap-3">
                <span className="text-xs text-slate-600 w-36 truncate">{p}</span>
                <div className="flex-1 bg-slate-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-[#000080] opacity-70" style={{ width: `${(v / maxProd) * 100}%` }} />
                </div>
                <span className="text-xs font-bold text-slate-700 w-20 text-right">{fmtNPR(v, true)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
            Revenue by Client
          </div>
          <div className="divide-y divide-slate-100">
            {topClients.slice(0, 5).map(c => (
              <div key={c.id} className="py-2 flex justify-between items-center text-sm">
                <div>
                  <div className="font-semibold text-slate-800">{c.name}</div>
                  <div className="text-xs text-slate-400">{c.totalOrders} orders · {c.city}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[#000080]">{fmtNPR(c.totalRevenue, true)}</div>
                  <div className="text-xs text-emerald-700">Collected: {fmtNPR(c.totalCollected, true)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { BUSINESSES, INVENTORY, FACTORY_ORDERS, MONTHLY_DATA } from "../../data/mockData";
import { FACTORY_INVOICES, PRODUCTION_RECORDS, getFactoryKPIs, getProductionByProduct } from "../../data/factoryMockData";
import { fmtNPR, cn } from "../../lib/utils";
import { useAppStore } from "../../store/useAppStore";

const BIZ = BUSINESSES.find((b) => b.id === "b2")!;

const RISK_STYLE: Record<string, string> = {
  low: "text-emerald-700 bg-emerald-50 border-emerald-200",
  medium: "text-amber-700 bg-amber-50 border-amber-200",
  high: "text-orange-700 bg-orange-50 border-orange-200",
  critical: "text-red-700 bg-red-50 border-red-200",
};

export default function FacOverview() {
  const { setPage } = useAppStore();
  const k = getFactoryKPIs();
  const byProduct = getProductionByProduct();
  const monthly = MONTHLY_DATA.b2;
  const maxRevenue = Math.max(...monthly.map(m => m.revenue));
  const inventoryValue = INVENTORY.reduce((s, i) => s + i.totalValue, 0);
  const rawMT = INVENTORY.filter(i => i.category === "raw").reduce((s, i) => s + i.closingStock, 0);
  const finishedMT = INVENTORY.filter(i => i.category === "finished").reduce((s, i) => s + i.closingStock, 0);
  const recentProduction = [...PRODUCTION_RECORDS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const openOrders = FACTORY_ORDERS.filter(o => o.status !== "delivered").length;

  const alerts: { label: string; level: string }[] = [];
  if (k.aging.d90plus > 0) alerts.push({ label: `NPR ${(k.aging.d90plus / 1000).toFixed(0)}K overdue 90+ days — CRITICAL`, level: "critical" });
  if (k.overdueAmount > 500000) alerts.push({ label: `Total overdue exceeds NPR 5L`, level: "high" });
  if (rawMT < 100) alerts.push({ label: `Raw material stock low: ${rawMT} MT remaining`, level: "medium" });
  if (openOrders > 2) alerts.push({ label: `${openOrders} open orders pending delivery`, level: "low" });

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#000080]">{BIZ.name}</h2>
          <p className="text-sm text-slate-500">Manufacturing ERP · {BIZ.city} · Est. {BIZ.established}</p>
        </div>
        <span className={cn("text-xs font-bold px-3 py-1.5 rounded-full border", BIZ.growth >= 0 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-red-50 text-red-700 border-red-200")}>
          {BIZ.growth > 0 ? "+" : ""}{BIZ.growth}% YTD
        </span>
      </div>

      {/* Primary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Monthly Production", value: `${k.totalProduced} MT`, sub: `Avg util: ${k.avgMachineUtil}%` },
          { label: "Revenue (June)", value: fmtNPR(BIZ.revenue, true), sub: `YTD: ${fmtNPR(BIZ.ytdRevenue, true)}` },
          { label: "Collections Received", value: fmtNPR(k.totalCollected, true), sub: `of ${fmtNPR(k.totalInvoiced, true)} invoiced` },
          { label: "Outstanding Balance", value: fmtNPR(k.totalOutstanding, true), sub: `${k.aging.d90plus > 0 ? "90+ days overdue present" : "No critical aging"}`, alert: k.aging.d90plus > 0 },
        ].map((kp) => (
          <div key={kp.label} className={cn("bg-white rounded-xl border p-4", kp.alert ? "border-red-300" : "border-slate-200")}>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">{kp.label}</div>
            <div className="text-2xl font-extrabold text-[#000080]">{kp.value}</div>
            <div className={cn("text-xs mt-1", kp.alert ? "text-red-600 font-semibold" : "text-slate-400")}>{kp.sub}</div>
          </div>
        ))}
      </div>

      {/* Row 2: Revenue chart + Inventory snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Bar Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 lg:col-span-2">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">
            Revenue Trend (Jan–Jun)
          </div>
          <div className="flex items-end gap-2 h-28">
            {monthly.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] text-slate-400 font-medium">{fmtNPR(m.revenue, true)}</span>
                <div
                  className="w-full rounded-t bg-[#000080] opacity-80"
                  style={{ height: `${(m.revenue / maxRevenue) * 80}px` }}
                />
                <div
                  className="w-full rounded-t bg-emerald-400 opacity-70"
                  style={{ height: `${(m.collections / maxRevenue) * 80}px`, marginTop: "1px" }}
                />
                <span className="text-[9px] text-slate-400">{m.month}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-2">
            <span className="flex items-center gap-1 text-[10px] text-slate-500"><span className="w-3 h-2 bg-[#000080] rounded-sm inline-block opacity-80" />Revenue</span>
            <span className="flex items-center gap-1 text-[10px] text-slate-500"><span className="w-3 h-2 bg-emerald-400 rounded-sm inline-block opacity-70" />Collections</span>
          </div>
        </div>

        {/* Inventory Snapshot */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
            Inventory Snapshot
          </div>
          <div className="space-y-3 text-sm">
            {[
              { label: "Raw Materials", value: `${rawMT} MT` },
              { label: "Finished Goods", value: `${finishedMT} MT` },
              { label: "WIP", value: `${INVENTORY.filter(i => i.category === "wip").reduce((s, i) => s + i.closingStock, 0)} MT` },
              { label: "Total Value", value: fmtNPR(inventoryValue, true) },
            ].map((r) => (
              <div key={r.label} className="flex justify-between">
                <span className="text-slate-500">{r.label}</span>
                <span className="font-bold text-[#000080]">{r.value}</span>
              </div>
            ))}
          </div>
          <button onClick={() => setPage("factory-inventory")} className="mt-3 pt-3 border-t border-slate-100 w-full text-xs text-[#000080] font-semibold text-left hover:underline">
            View full inventory →
          </button>
        </div>
      </div>

      {/* Row 3: Collections Aging + Production by Product */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Collections Aging */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Collections Aging</span>
            <button onClick={() => setPage("factory-collections")} className="text-xs text-[#000080] font-semibold hover:underline">View all</button>
          </div>
          <div className="space-y-2">
            {[
              { label: "Current (not yet due)", val: k.aging.current, style: "bg-emerald-500" },
              { label: "1–30 days overdue", val: k.aging.d30, style: "bg-amber-400" },
              { label: "31–60 days overdue", val: k.aging.d60, style: "bg-orange-500" },
              { label: "61–90 days overdue", val: k.aging.d90, style: "bg-red-500" },
              { label: "90+ days — CRITICAL", val: k.aging.d90plus, style: "bg-red-800" },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-3 text-sm">
                <div className={cn("w-2 h-2 rounded-full flex-shrink-0", row.style)} />
                <span className="flex-1 text-slate-600 text-xs">{row.label}</span>
                <span className={cn("font-bold text-xs", row.val > 0 ? "text-slate-800" : "text-slate-300")}>
                  {row.val > 0 ? fmtNPR(row.val, true) : "—"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Production by Product */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Production by Product</span>
            <button onClick={() => setPage("factory-production")} className="text-xs text-[#000080] font-semibold hover:underline">View all</button>
          </div>
          <div className="space-y-3">
            {byProduct.map((p) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="text-xs text-slate-600 w-36 truncate">{p.name}</span>
                <div className="flex-1 bg-slate-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-[#000080] opacity-70" style={{ width: `${(p.qty / byProduct[0].qty) * 100}%` }} />
                </div>
                <span className="text-xs font-bold text-slate-700 w-16 text-right">{p.qty} MT</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Risk Alerts + Recent Production */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Risk Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
            Risk Alerts
          </div>
          {alerts.length === 0 ? (
            <p className="text-sm text-slate-400 py-4">No alerts at this time.</p>
          ) : (
            <div className="space-y-2">
              {alerts.map((a, i) => (
                <div key={i} className={cn("flex items-center gap-3 px-3 py-2 rounded-lg border text-xs font-medium", RISK_STYLE[a.level])}>
                  <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", a.level === "critical" ? "bg-red-600" : a.level === "high" ? "bg-orange-500" : a.level === "medium" ? "bg-amber-500" : "bg-slate-400")} />
                  {a.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Production */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Recent Production</span>
            <button onClick={() => setPage("factory-production")} className="text-xs text-[#000080] font-semibold hover:underline">View all</button>
          </div>
          <div className="divide-y divide-slate-100">
            {recentProduction.map((r) => (
              <div key={r.id} className="py-2 flex items-center justify-between text-sm">
                <div>
                  <div className="font-semibold text-slate-800">{r.productName}</div>
                  <div className="text-xs text-slate-400">{r.date} · {r.shift} · {r.batchNumber}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[#000080]">{r.quantityProduced} MT</div>
                  <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded uppercase",
                    r.qualityGrade === "A" ? "text-emerald-700 bg-emerald-50" :
                    r.qualityGrade === "B" ? "text-amber-700 bg-amber-50" : "text-red-700 bg-red-50"
                  )}>
                    Grade {r.qualityGrade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

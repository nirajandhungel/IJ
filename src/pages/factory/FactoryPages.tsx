import React from "react";
import { Download, Package } from "lucide-react";
import type { Page } from "../../types";
import { BUSINESSES, MONTHLY_DATA, INVENTORY, FACTORY_ORDERS, TASKS } from "../../data/mockData";
import BusinessPageShell from "../../components/shared/BusinessPageShell";
import RevenueChart from "../../components/shared/RevenueChart";
import CollectionSummary from "../../components/shared/CollectionSummary";
import TargetProgressBar from "../../components/shared/TargetProgressBar";
import { fmtNPR, pct, cn, priorityColor } from "../../lib/utils";

const BIZ = BUSINESSES.find((b) => b.id === "b2")!;

interface Props { page: Page; }

export default function FactoryPages({ page }: Props) {
  const monthly = MONTHLY_DATA.b2;
  const tasks = TASKS.filter((t) => t.businessId === "b2");
  const closingStock = INVENTORY.reduce((a, i) => a + i.closingStock, 0);
  const inventoryValue = INVENTORY.reduce((a, i) => a + i.totalValue, 0);
  const openOrders = FACTORY_ORDERS.filter((o) => o.status !== "delivered").length;

  if (page === "factory-overview") {
    return (
      <BusinessPageShell business={BIZ} kpis={[
        { label: "Production Output", value: `${closingStock} MT` },
        { label: "Closing Stock", value: fmtNPR(inventoryValue, true) },
        { label: "Open Orders", value: String(openOrders) },
        { label: "Collection Achievement", value: `${pct(BIZ.collectionAchieved, BIZ.collectionTarget)}%` },
      ]}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="border border-slate-200 rounded-xl p-5">
            <RevenueChart data={monthly} showEbitda type="bar" title="Revenue & EBITDA" />
          </div>
          <CollectionSummary target={BIZ.collectionTarget} achieved={BIZ.collectionAchieved} outstanding={BIZ.outstandingReceivables} />
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "factory-production") {
    return (
      <BusinessPageShell business={BIZ}>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Production Output</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {[{ l: "Raw Materials", v: INVENTORY.filter((i) => i.category === "raw").reduce((a, i) => a + i.closingStock, 0) },
            { l: "WIP", v: INVENTORY.filter((i) => i.category === "wip").reduce((a, i) => a + i.closingStock, 0) },
            { l: "Finished Goods", v: INVENTORY.filter((i) => i.category === "finished").reduce((a, i) => a + i.closingStock, 0) },
            { l: "Monthly Output", v: 157 },
          ].map((k) => (
            <div key={k.l} className="border border-slate-200 rounded-xl p-4 text-center">
              <div className="text-xs text-slate-500 font-bold uppercase">{k.l}</div>
              <div className="text-2xl font-extrabold text-[#000080] mt-1">{k.v} MT</div>
            </div>
          ))}
        </div>
        <RevenueChart data={monthly} title="Production vs Revenue Correlation" />
      </BusinessPageShell>
    );
  }

  if (page === "factory-revenue" || page === "factory-collections") {
    return (
      <BusinessPageShell business={BIZ}>
        <RevenueChart data={monthly} showCollections type={page === "factory-collections" ? "bar" : "area"} title={page === "factory-collections" ? "Collection Trend" : "Revenue Trend"} />
        <div className="mt-5"><CollectionSummary target={BIZ.collectionTarget} achieved={BIZ.collectionAchieved} outstanding={BIZ.outstandingReceivables} /></div>
      </BusinessPageShell>
    );
  }

  if (page === "factory-inventory") {
    return (
      <BusinessPageShell business={BIZ}>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Inventory — Closing Stock = Opening + Purchases − Consumption − Sales</h3>
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left">Item</th>
                <th className="px-4 py-3 text-center">Category</th>
                <th className="px-4 py-3 text-right">Opening</th>
                <th className="px-4 py-3 text-right">Purchased</th>
                <th className="px-4 py-3 text-right">Consumed</th>
                <th className="px-4 py-3 text-right">Sold</th>
                <th className="px-4 py-3 text-right">Closing</th>
                <th className="px-4 py-3 text-right">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INVENTORY.map((i) => (
                <tr key={i.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium">{i.name}</td>
                  <td className="px-4 py-3 text-center capitalize">{i.category}</td>
                  <td className="px-4 py-3 text-right">{i.openingStock}</td>
                  <td className="px-4 py-3 text-right">{i.purchased}</td>
                  <td className="px-4 py-3 text-right">{i.consumed}</td>
                  <td className="px-4 py-3 text-right">{i.sold}</td>
                  <td className="px-4 py-3 text-right font-bold">{i.closingStock} {i.unit}</td>
                  <td className="px-4 py-3 text-right font-bold">{fmtNPR(i.totalValue, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "factory-orders") {
    return (
      <BusinessPageShell business={BIZ}>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Open Orders ({openOrders})</h3>
        <div className="space-y-3">
          {FACTORY_ORDERS.map((o) => (
            <div key={o.id} className="border border-slate-200 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="font-bold">{o.client} — {o.product}</div>
                <div className="text-sm text-slate-500">{o.quantity} units · Ordered {o.orderDate} · Delivery {o.expectedDelivery}</div>
              </div>
              <div className="text-right">
                <div className="font-bold">{fmtNPR(o.value, true)}</div>
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                  o.status === "delivered" ? "bg-emerald-100 text-emerald-700" : o.status === "production" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                )}>{o.status}</span>
              </div>
            </div>
          ))}
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "factory-targets") {
    return (
      <BusinessPageShell business={BIZ}>
        <TargetProgressBar label="Revenue Target" current={BIZ.revenue} target={BIZ.revenueTarget} pct={pct(BIZ.revenue, BIZ.revenueTarget)} formatValue={(n) => fmtNPR(n, true)} />
        <div className="mt-4"><TargetProgressBar label="Collection Target" current={BIZ.collectionAchieved} target={BIZ.collectionTarget} pct={pct(BIZ.collectionAchieved, BIZ.collectionTarget)} formatValue={(n) => fmtNPR(n, true)} /></div>
      </BusinessPageShell>
    );
  }

  if (page === "factory-tasks") {
    return (
      <BusinessPageShell business={BIZ}>
        <div className="space-y-3">{tasks.map((t) => (
          <div key={t.id} className="border border-slate-200 rounded-xl p-4">
            <div className="font-bold text-sm">{t.title}</div>
            <div className="text-sm text-slate-600 mt-1">{t.description}</div>
            <div className="flex gap-2 mt-2"><span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", priorityColor(t.priority))}>{t.priority}</span><span className="text-xs uppercase">{t.status}</span></div>
          </div>
        ))}</div>
      </BusinessPageShell>
    );
  }

  if (page === "factory-reports") {
    return (
      <BusinessPageShell business={BIZ}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {["Production Report", "Inventory Valuation", "Order Fulfillment", "Revenue & Collection", "EBITDA Analysis"].map((r) => (
            <button key={r} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50">
              <span className="font-semibold text-sm">{r}</span><Download size={16} className="text-slate-400" />
            </button>
          ))}
        </div>
      </BusinessPageShell>
    );
  }

  return null;
}

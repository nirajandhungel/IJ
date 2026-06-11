import React, { useState } from "react";
import { FACTORY_ORDERS } from "../../data/mockData";
import { FACTORY_CLIENTS } from "../../data/factoryMockData";
import { fmtNPR, cn } from "../../lib/utils";

const STATUS_STYLE: Record<string, string> = {
  pending: "text-slate-600 bg-slate-50 border-slate-200",
  production: "text-blue-700 bg-blue-50 border-blue-200",
  dispatch: "text-amber-700 bg-amber-50 border-amber-200",
  delivered: "text-emerald-700 bg-emerald-50 border-emerald-200",
};

export default function FacOrders() {
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = FACTORY_ORDERS.filter(o => statusFilter === "all" || o.status === statusFilter);
  const totalValue = filtered.reduce((s, o) => s + o.value, 0);
  const openCount = FACTORY_ORDERS.filter(o => o.status !== "delivered").length;
  const deliveredCount = FACTORY_ORDERS.filter(o => o.status === "delivered").length;

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Orders</h2>
        <p className="text-sm text-slate-500">Production orders, dispatch status and delivery tracking</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Orders", value: FACTORY_ORDERS.length.toString() },
          { label: "Open Orders", value: openCount.toString() },
          { label: "Delivered", value: deliveredCount.toString() },
          { label: "Order Value (filtered)", value: fmtNPR(totalValue, true) },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-xl border border-slate-200 px-4 py-3">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{k.label}</div>
            <div className="text-2xl font-extrabold text-[#000080]">{k.value}</div>
          </div>
        ))}
      </div>

      {/* Status filter */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap gap-2">
        {["all", "pending", "production", "dispatch", "delivered"].map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={cn("px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-colors",
              statusFilter === s ? "bg-[#000080] text-white border-[#000080]" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
            )}>
            {s === "all" ? "All Orders" : s}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#000080] text-white text-xs uppercase">
                <th className="px-4 py-3 text-left">Client</th>
                <th className="px-4 py-3 text-left">Product</th>
                <th className="px-4 py-3 text-right">Qty (MT)</th>
                <th className="px-4 py-3 text-right">Value</th>
                <th className="px-4 py-3 text-left">Order Date</th>
                <th className="px-4 py-3 text-left">Expected Delivery</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(o => {
                const isDelayed = o.status !== "delivered" && new Date(o.expectedDelivery) < new Date("2026-06-11");
                return (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{o.client}</td>
                    <td className="px-4 py-3 text-slate-600">{o.product}</td>
                    <td className="px-4 py-3 text-right font-bold text-[#000080]">{o.quantity}</td>
                    <td className="px-4 py-3 text-right font-semibold">{fmtNPR(o.value, true)}</td>
                    <td className="px-4 py-3 text-xs text-slate-400">{o.orderDate}</td>
                    <td className="px-4 py-3 text-xs">
                      <span className={cn(isDelayed ? "text-red-600 font-semibold" : "text-slate-400")}>
                        {o.expectedDelivery}{isDelayed ? " — Delayed" : ""}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded border uppercase", STATUS_STYLE[o.status])}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">No orders found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

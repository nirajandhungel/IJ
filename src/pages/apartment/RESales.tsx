import React, { useState } from "react";
import { DollarSign, TrendingUp, CheckCircle, Clock, Filter } from "lucide-react";
import { APARTMENT_UNITS } from "../../data/realEstateMockData";
import { fmtNPR, cn } from "../../lib/utils";

const STATUS_COLORS: Record<string, string> = {
  available: "bg-emerald-100 text-emerald-700 border-emerald-200",
  sold: "bg-blue-100 text-blue-700 border-blue-200",
  reserved: "bg-amber-100 text-amber-700 border-amber-200",
};

const INS_STATUS: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-700",
  pending: "bg-slate-100 text-slate-500",
  partial: "bg-amber-100 text-amber-700",
  overdue: "bg-red-100 text-red-700",
};

export default function RESales() {
  const [salespersonFilter, setSalespersonFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const salespeople = Array.from(new Set(APARTMENT_UNITS.flatMap(a => a.salespersonName ? [a.salespersonName] : [])));

  const soldOrReserved = APARTMENT_UNITS
    .filter((a) => a.status === "sold" || a.status === "reserved")
    .filter((a) => salespersonFilter === "all" || a.salespersonName === salespersonFilter)
    .filter((a) => statusFilter === "all" || a.status === statusFilter);

  const totalRevenue = soldOrReserved.reduce((s, a) => s + a.totalValue, 0);
  const collected = soldOrReserved.reduce((s, a) => s + a.paidAmount, 0);
  const outstanding = soldOrReserved.reduce((s, a) => s + a.remainingBalance, 0);

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Sales Pipeline</h2>
        <p className="text-sm text-slate-500">All sold and reserved apartments with installment tracking</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Total Sale Value", value: fmtNPR(totalRevenue, true), icon: DollarSign, color: "bg-blue-600", sub: `${soldOrReserved.length} transactions` },
          { label: "Amount Collected", value: fmtNPR(collected, true), icon: CheckCircle, color: "bg-emerald-600", sub: `${Math.round((collected / totalRevenue) * 100)}% collection rate` },
          { label: "Balance Pending", value: fmtNPR(outstanding, true), icon: Clock, color: "bg-amber-500", sub: "Across all installments" },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-4">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", k.color)}>
              <k.icon size={22} className="text-white" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{k.label}</div>
              <div className="text-xl font-extrabold text-[#000080]">{k.value}</div>
              <div className="text-xs text-slate-400">{k.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap gap-3">
        <select value={salespersonFilter} onChange={(e) => setSalespersonFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All Salespersons</option>
          {salespeople.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All (Sold + Reserved)</option>
          <option value="sold">Sold Only</option>
          <option value="reserved">Reserved Only</option>
        </select>
      </div>

      {/* Sales Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#000080] text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Apartment</th>
                <th className="px-4 py-3 text-left">Buyer</th>
                <th className="px-4 py-3 text-right">Total Price</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Inst. 1</th>
                <th className="px-4 py-3 text-center">Inst. 2</th>
                <th className="px-4 py-3 text-center">Inst. 3</th>
                <th className="px-4 py-3 text-right">Collected</th>
                <th className="px-4 py-3 text-right">Balance</th>
                <th className="px-4 py-3 text-left">Salesperson</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {soldOrReserved.map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-semibold">{apt.name}</div>
                    <div className="text-xs text-slate-400">{apt.type} · {apt.area} sqft</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{apt.clientName ?? "—"}</div>
                    <div className="text-xs text-slate-400">{apt.clientPhone ?? ""}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700">{fmtNPR(apt.totalValue, true)}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border", STATUS_COLORS[apt.status])}>
                      {apt.status}
                    </span>
                  </td>
                  {apt.installments.map((ins) => (
                    <td key={ins.number} className="px-4 py-3 text-center">
                      <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded uppercase", INS_STATUS[ins.status])}>
                        {ins.status}
                      </span>
                      <div className="text-[9px] text-slate-400 mt-0.5">{fmtNPR(ins.amount, true)}</div>
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right font-bold text-blue-700">{fmtNPR(apt.paidAmount, true)}</td>
                  <td className={cn("px-4 py-3 text-right font-bold", apt.remainingBalance > 0 ? "text-amber-600" : "text-emerald-600")}>
                    {apt.remainingBalance > 0 ? fmtNPR(apt.remainingBalance, true) : "✓ Paid"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-[9px] font-bold text-emerald-700">
                        {apt.salespersonName?.split(" ").map(n => n[0]).join("") ?? "?"}
                      </div>
                      <span className="text-xs">{apt.salespersonName}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50 border-t-2 border-slate-200">
              <tr>
                <td colSpan={2} className="px-4 py-3 text-xs font-bold uppercase text-slate-500">Totals</td>
                <td className="px-4 py-3 text-right font-extrabold text-emerald-700">{fmtNPR(totalRevenue, true)}</td>
                <td colSpan={4} />
                <td className="px-4 py-3 text-right font-extrabold text-blue-700">{fmtNPR(collected, true)}</td>
                <td className="px-4 py-3 text-right font-extrabold text-amber-600">{fmtNPR(outstanding, true)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

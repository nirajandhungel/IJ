import React, { useState } from "react";
import { FACTORY_INVOICES, FACTORY_CLIENTS } from "../../data/factoryMockData";
import { BUSINESSES } from "../../data/mockData";
import { fmtNPR, cn } from "../../lib/utils";

const BIZ = BUSINESSES.find(b => b.id === "b2")!;

const STATUS_STYLE: Record<string, string> = {
  paid: "text-emerald-700 bg-emerald-50 border-emerald-200",
  partial: "text-amber-700 bg-amber-50 border-amber-200",
  pending: "text-blue-700 bg-blue-50 border-blue-200",
  overdue: "text-red-700 bg-red-50 border-red-200",
};

const RISK_STYLE: Record<string, string> = {
  low: "text-emerald-700 bg-emerald-50 border-emerald-200",
  medium: "text-amber-700 bg-amber-50 border-amber-200",
  high: "text-orange-700 bg-orange-50 border-orange-200",
  critical: "text-red-700 bg-red-50 border-red-200",
};

export default function FacCollections() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [spFilter, setSpFilter] = useState("all");

  const today = new Date("2026-06-11");

  const invoices = FACTORY_INVOICES
    .filter(i => statusFilter === "all" || i.status === statusFilter)
    .filter(i => spFilter === "all" || i.salespersonId === spFilter)
    .sort((a, b) => b.date.localeCompare(a.date));

  const totalInvoiced = FACTORY_INVOICES.reduce((s, i) => s + i.amount, 0);
  const totalCollected = FACTORY_INVOICES.reduce((s, i) => s + i.paid, 0);
  const totalOutstanding = FACTORY_INVOICES.reduce((s, i) => s + i.outstanding, 0);
  const overdueAmt = FACTORY_INVOICES.filter(i => i.status === "overdue").reduce((s, i) => s + i.outstanding, 0);

  // Aging
  const aging = { current: 0, d30: 0, d60: 0, d90: 0, d90plus: 0 };
  FACTORY_INVOICES.filter(i => i.outstanding > 0).forEach(i => {
    const days = Math.floor((today.getTime() - new Date(i.dueDate).getTime()) / 86400000);
    if (days <= 0) aging.current += i.outstanding;
    else if (days <= 30) aging.d30 += i.outstanding;
    else if (days <= 60) aging.d60 += i.outstanding;
    else if (days <= 90) aging.d90 += i.outstanding;
    else aging.d90plus += i.outstanding;
  });

  const salespeople = Array.from(new Set(FACTORY_INVOICES.map(i => i.salespersonId)));

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Collections</h2>
        <p className="text-sm text-slate-500">Invoice status, aging analysis and client-wise outstanding</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Invoiced", value: fmtNPR(totalInvoiced, true) },
          { label: "Collected", value: fmtNPR(totalCollected, true) },
          { label: "Outstanding", value: fmtNPR(totalOutstanding, true) },
          { label: "Overdue", value: fmtNPR(overdueAmt, true), alert: true },
        ].map(k => (
          <div key={k.label} className={cn("bg-white rounded-xl border px-4 py-3", k.alert ? "border-red-300" : "border-slate-200")}>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{k.label}</div>
            <div className={cn("text-2xl font-extrabold", k.alert ? "text-red-600" : "text-[#000080]")}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Aging Report */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
          Receivables Aging Report
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
              <tr>
                <th className="px-3 py-2 text-left">Bucket</th>
                <th className="px-3 py-2 text-right">Amount</th>
                <th className="px-3 py-2 text-left w-64">Distribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { label: "Current (not yet due)", val: aging.current, bar: "bg-emerald-500", flag: "" },
                { label: "1–30 days overdue", val: aging.d30, bar: "bg-amber-400", flag: "" },
                { label: "31–60 days overdue", val: aging.d60, bar: "bg-orange-500", flag: "Warning" },
                { label: "61–90 days overdue", val: aging.d90, bar: "bg-red-500", flag: "High Risk" },
                { label: "90+ days overdue", val: aging.d90plus, bar: "bg-red-800", flag: "CRITICAL" },
              ].map(row => (
                <tr key={row.label} className="hover:bg-slate-50">
                  <td className="px-3 py-2">
                    <span className="text-slate-700">{row.label}</span>
                    {row.flag && <span className={cn("ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded", row.flag === "CRITICAL" ? "bg-red-100 text-red-700" : row.flag === "High Risk" ? "bg-orange-100 text-orange-700" : "bg-amber-100 text-amber-700")}>{row.flag}</span>}
                  </td>
                  <td className="px-3 py-2 text-right font-bold text-slate-800">
                    {row.val > 0 ? fmtNPR(row.val, true) : <span className="text-slate-300 font-normal">—</span>}
                  </td>
                  <td className="px-3 py-2">
                    {totalOutstanding > 0 && row.val > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-2">
                          <div className={cn("h-2 rounded-full", row.bar)} style={{ width: `${(row.val / totalOutstanding) * 100}%` }} />
                        </div>
                        <span className="text-xs text-slate-400 w-8">{Math.round((row.val / totalOutstanding) * 100)}%</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Client Outstanding */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
          Client-wise Outstanding
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-2 text-left">Client</th>
                <th className="px-4 py-2 text-left">Salesperson</th>
                <th className="px-4 py-2 text-right">Total Revenue</th>
                <th className="px-4 py-2 text-right">Collected</th>
                <th className="px-4 py-2 text-right">Outstanding</th>
                <th className="px-4 py-2 text-center">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FACTORY_CLIENTS.sort((a, b) => b.outstanding - a.outstanding).map(c => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2">
                    <div className="font-semibold text-slate-800">{c.name}</div>
                    <div className="text-xs text-slate-400">{c.contactPerson} · {c.city}</div>
                  </td>
                  <td className="px-4 py-2 text-xs text-slate-600">{c.assignedSalesperson}</td>
                  <td className="px-4 py-2 text-right">{fmtNPR(c.totalRevenue, true)}</td>
                  <td className="px-4 py-2 text-right text-emerald-700 font-semibold">{fmtNPR(c.totalCollected, true)}</td>
                  <td className="px-4 py-2 text-right font-bold text-red-600">{c.outstanding > 0 ? fmtNPR(c.outstanding, true) : <span className="text-emerald-600 font-normal">Nil</span>}</td>
                  <td className="px-4 py-2 text-center">
                    <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded border uppercase", RISK_STYLE[c.riskLevel])}>
                      {c.riskLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-slate-100 flex-wrap gap-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Invoice Register</span>
          <div className="flex gap-2">
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#000080]">
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="partial">Partial</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#000080] text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-2 text-left">Invoice</th>
                <th className="px-4 py-2 text-left">Client</th>
                <th className="px-4 py-2 text-left">Product</th>
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">Due Date</th>
                <th className="px-4 py-2 text-right">Amount</th>
                <th className="px-4 py-2 text-right">Paid</th>
                <th className="px-4 py-2 text-right">Outstanding</th>
                <th className="px-4 py-2 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map(i => (
                <tr key={i.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2 text-xs font-mono text-slate-600">{i.invoiceNumber}</td>
                  <td className="px-4 py-2 font-medium text-slate-800">{i.clientName}</td>
                  <td className="px-4 py-2 text-xs text-slate-500">{i.product}</td>
                  <td className="px-4 py-2 text-xs text-slate-400">{i.date}</td>
                  <td className="px-4 py-2 text-xs text-slate-400">{i.dueDate}</td>
                  <td className="px-4 py-2 text-right">{fmtNPR(i.amount, true)}</td>
                  <td className="px-4 py-2 text-right text-emerald-700 font-semibold">{i.paid > 0 ? fmtNPR(i.paid, true) : "—"}</td>
                  <td className="px-4 py-2 text-right font-bold text-red-600">{i.outstanding > 0 ? fmtNPR(i.outstanding, true) : <span className="text-emerald-600 font-normal">Nil</span>}</td>
                  <td className="px-4 py-2 text-center">
                    <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded border uppercase", STATUS_STYLE[i.status])}>
                      {i.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

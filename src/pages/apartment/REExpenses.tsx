import React, { useState } from "react";
import { Receipt, TrendingDown, Filter, Building } from "lucide-react";
import { APARTMENT_EXPENSES } from "../../data/realEstateMockData";
import { fmtNPR, cn } from "../../lib/utils";

const CATEGORY_COLORS: Record<string, string> = {
  maintenance: "bg-blue-100 text-blue-700",
  construction: "bg-purple-100 text-purple-700",
  marketing: "bg-pink-100 text-pink-700",
  legal: "bg-amber-100 text-amber-700",
  utilities: "bg-cyan-100 text-cyan-700",
  other: "bg-slate-100 text-slate-600",
};

const CATEGORY_ICONS: Record<string, string> = {
  maintenance: "🔧",
  construction: "🏗️",
  marketing: "📣",
  legal: "⚖️",
  utilities: "💡",
  other: "📦",
};

export default function REExpenses() {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [aptFilter, setAptFilter] = useState("all");

  const apartments = Array.from(new Set(APARTMENT_EXPENSES.map(e => e.apartmentName)));
  const categories = Array.from(new Set(APARTMENT_EXPENSES.map(e => e.category)));

  const filtered = APARTMENT_EXPENSES
    .filter(e => categoryFilter === "all" || e.category === categoryFilter)
    .filter(e => aptFilter === "all" || e.apartmentName === aptFilter)
    .sort((a, b) => b.date.localeCompare(a.date));

  const totalExpenses = filtered.reduce((s, e) => s + e.amount, 0);

  // Grouped by category for the summary
  const byCategory = categories.map(cat => ({
    cat,
    total: APARTMENT_EXPENSES.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0),
    count: APARTMENT_EXPENSES.filter(e => e.category === cat).length,
  })).sort((a, b) => b.total - a.total);

  const grandTotal = APARTMENT_EXPENSES.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Expenses</h2>
        <p className="text-sm text-slate-500">Maintenance, construction, marketing and operational costs</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Total Expenses</div>
          <div className="text-2xl font-extrabold text-red-600">{fmtNPR(grandTotal, true)}</div>
          <div className="text-xs text-slate-400">{APARTMENT_EXPENSES.length} transactions</div>
        </div>
        {byCategory.slice(0, 3).map(b => (
          <div key={b.cat} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <span>{CATEGORY_ICONS[b.cat]}</span>
              <span className="text-xs text-slate-500 uppercase tracking-wide capitalize">{b.cat}</span>
            </div>
            <div className="text-xl font-extrabold text-[#000080]">{fmtNPR(b.total, true)}</div>
            <div className="text-xs text-slate-400">{b.count} transactions</div>
          </div>
        ))}
      </div>

      {/* Category breakdown chart (visual bars) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-[#000080] text-sm uppercase tracking-wide mb-4">Expense Breakdown by Category</h3>
        <div className="space-y-3">
          {byCategory.map(b => (
            <div key={b.cat} className="flex items-center gap-3">
              <span className="text-sm w-24 capitalize text-slate-600 flex items-center gap-1">
                <span>{CATEGORY_ICONS[b.cat]}</span> {b.cat}
              </span>
              <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className={cn("h-3 rounded-full", b.cat === "construction" ? "bg-purple-500" : b.cat === "maintenance" ? "bg-blue-500" : b.cat === "marketing" ? "bg-pink-500" : b.cat === "legal" ? "bg-amber-500" : "bg-cyan-500")}
                  style={{ width: `${Math.round((b.total / grandTotal) * 100)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-slate-700 w-16 text-right">{fmtNPR(b.total, true)}</span>
              <span className="text-xs text-slate-400 w-8 text-right">{Math.round((b.total / grandTotal) * 100)}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap gap-3">
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
        </select>
        <select value={aptFilter} onChange={(e) => setAptFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All Apartments</option>
          {apartments.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <div className="ml-auto text-sm font-bold text-slate-600">
          Showing: <span className="text-red-600">{fmtNPR(totalExpenses, true)}</span>
        </div>
      </div>

      {/* Expense Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#000080] text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Apartment</th>
                <th className="px-4 py-3 text-center">Category</th>
                <th className="px-4 py-3 text-left">Description</th>
                <th className="px-4 py-3 text-left">Vendor</th>
                <th className="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-500 text-xs">{e.date}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Building size={11} className="text-slate-400" />
                      <span className="text-xs font-medium">{e.apartmentName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase capitalize", CATEGORY_COLORS[e.category])}>
                      {CATEGORY_ICONS[e.category]} {e.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{e.description}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{e.vendor ?? "—"}</td>
                  <td className="px-4 py-3 text-right font-bold text-red-600">{fmtNPR(e.amount)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50 border-t-2 border-slate-200">
              <tr>
                <td colSpan={5} className="px-4 py-3 text-xs font-bold uppercase text-slate-500">Total ({filtered.length} records)</td>
                <td className="px-4 py-3 text-right font-extrabold text-red-600">{fmtNPR(totalExpenses)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

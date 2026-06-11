import React from "react";
import { FileText, Download, BarChart3, Users, DollarSign, TrendingUp } from "lucide-react";
import { APARTMENT_UNITS, CLIENT_VISITS, RE_SALESPEOPLE, APARTMENT_EXPENSES, getRealEstateKPIs } from "../../data/realEstateMockData";
import { fmtNPR, cn } from "../../lib/utils";

export default function REReports() {
  const kpis = getRealEstateKPIs();
  const totalExpenses = APARTMENT_EXPENSES.reduce((s, e) => s + e.amount, 0);

  // Visit → Sale conversion by apartment
  const aptConversion = APARTMENT_UNITS.map((apt) => {
    const visits = CLIENT_VISITS.filter(v => v.apartmentId === apt.id).length;
    const converted = CLIENT_VISITS.filter(v => v.apartmentId === apt.id && v.statusAfterVisit === "booked").length;
    return { name: apt.name, visits, converted, rate: visits > 0 ? Math.round((converted / visits) * 100) : 0 };
  }).sort((a, b) => b.visits - a.visits);

  // Week-by-week visit summary (mock grouped)
  const weekSummary = [
    { week: "11 Jun – 17 Jun", visits: CLIENT_VISITS.filter(v => v.visitDate >= "2026-06-11").length, interested: CLIENT_VISITS.filter(v => v.visitDate >= "2026-06-11" && (v.feedback === "interested" || v.feedback === "negotiating")).length, followups: CLIENT_VISITS.filter(v => v.visitDate >= "2026-06-11" && v.followUpRequested).length },
    { week: "4 Jun – 10 Jun", visits: CLIENT_VISITS.filter(v => v.visitDate >= "2026-06-04" && v.visitDate < "2026-06-11").length, interested: 2, followups: 2 },
    { week: "28 May – 3 Jun", visits: CLIENT_VISITS.filter(v => v.visitDate < "2026-06-04").length, interested: 1, followups: 0 },
  ];

  const reports = [
    { name: "Sales Report — June 2026", icon: DollarSign, color: "text-blue-600", desc: `${kpis.sold} apartments sold · ${fmtNPR(kpis.totalRevenueGenerated, true)} collected` },
    { name: "Client Visit Report", icon: Users, color: "text-purple-600", desc: `${kpis.totalVisits} visits · ${kpis.conversionRate}% conversion rate` },
    { name: "Installment Collection Report", icon: TrendingUp, color: "text-emerald-600", desc: `${fmtNPR(kpis.totalRevenueGenerated, true)} collected · ${fmtNPR(kpis.totalPending, true)} pending` },
    { name: "Expense Report — All Apartments", icon: FileText, color: "text-red-600", desc: `${APARTMENT_EXPENSES.length} transactions · ${fmtNPR(totalExpenses, true)} total` },
    { name: "Salesperson Performance Report", icon: BarChart3, color: "text-amber-600", desc: `${RE_SALESPEOPLE.length} salespeople · Top: ${RE_SALESPEOPLE.sort((a, b) => b.totalRevenue - a.totalRevenue)[0].name}` },
    { name: "Property Inventory Report", icon: FileText, color: "text-cyan-600", desc: `${kpis.total} total · ${kpis.available} available · ${kpis.reserved} reserved` },
  ];

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Reports</h2>
        <p className="text-sm text-slate-500">Sales analytics, visit reports, collection summaries and activity timeline</p>
      </div>

      {/* Report Downloads */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {reports.map((r) => (
          <button key={r.name} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:border-blue-300 hover:shadow-md text-left transition-all flex items-center gap-4 group">
            <div className={cn("w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform", r.color)}>
              <r.icon size={18} />
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm text-slate-800">{r.name}</div>
              <div className="text-xs text-slate-400">{r.desc}</div>
            </div>
            <Download size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors flex-shrink-0" />
          </button>
        ))}
      </div>

      {/* Activity Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-[#000080] text-sm uppercase tracking-wide mb-4">📅 Weekly Activity Timeline</h3>
        <div className="space-y-4">
          {weekSummary.map((w) => (
            <div key={w.week} className="border border-slate-200 rounded-xl p-4">
              <div className="font-bold text-sm text-[#000080] mb-2">🗓 {w.week}</div>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-1.5 text-slate-600"><Users size={14} className="text-blue-500" /> <span className="font-semibold">{w.visits}</span> client visit{w.visits !== 1 ? "s" : ""}</span>
                <span className="flex items-center gap-1.5 text-emerald-700"><TrendingUp size={14} /> <span className="font-semibold">{w.interested}</span> interested / negotiating</span>
                <span className="flex items-center gap-1.5 text-amber-600"><FileText size={14} /> <span className="font-semibold">{w.followups}</span> follow-up{w.followups !== 1 ? "s" : ""} pending</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Conversion by Apartment */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-[#000080] text-sm uppercase tracking-wide mb-4">Visit → Sale Conversion by Apartment</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2 text-left">Apartment</th>
                <th className="px-4 py-2 text-center">Total Visits</th>
                <th className="px-4 py-2 text-center">Converted</th>
                <th className="px-4 py-2 text-center">Conv. Rate</th>
                <th className="px-4 py-2 text-left">Visual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {aptConversion.map((a) => (
                <tr key={a.name} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium text-slate-700">{a.name}</td>
                  <td className="px-4 py-2 text-center font-bold">{a.visits}</td>
                  <td className="px-4 py-2 text-center text-emerald-700 font-bold">{a.converted}</td>
                  <td className="px-4 py-2 text-center">
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full", a.rate >= 20 ? "bg-emerald-100 text-emerald-700" : a.rate >= 10 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500")}>
                      {a.rate}%
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <div className="w-32 bg-slate-100 rounded-full h-2">
                      <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${a.rate}%` }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salesperson Performance Summary */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-[#000080] text-sm uppercase tracking-wide mb-4">Salesperson Collection Report</h3>
        <div className="space-y-3">
          {RE_SALESPEOPLE.sort((a, b) => b.totalRevenue - a.totalRevenue).map((sp) => {
            const myUnits = APARTMENT_UNITS.filter(a => a.salespersonId === sp.id);
            const collected = myUnits.reduce((s, a) => s + a.paidAmount, 0);
            const total = myUnits.reduce((s, a) => s + a.totalValue, 0);
            const pct = total > 0 ? Math.round((collected / total) * 100) : 0;
            return (
              <div key={sp.id} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700 flex-shrink-0">{sp.avatar}</div>
                <div className="w-28 font-semibold text-sm truncate">{sp.name}</div>
                <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div className="h-3 rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs font-bold w-8 text-right">{pct}%</span>
                <span className="text-xs text-slate-500 w-24 text-right">{fmtNPR(collected, true)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

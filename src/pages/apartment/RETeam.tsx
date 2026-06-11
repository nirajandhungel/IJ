import React from "react";
import { UserCheck, TrendingUp, Star, Phone, Mail, Building } from "lucide-react";
import { RE_SALESPEOPLE, APARTMENT_UNITS, CLIENT_VISITS } from "../../data/realEstateMockData";
import { fmtNPR, cn } from "../../lib/utils";

export default function RETeam() {
  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Sales Team</h2>
        <p className="text-sm text-slate-500">Salesperson performance, assigned properties and visit stats</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Active Salespersons", value: RE_SALESPEOPLE.filter(s => s.status === "active").length },
          { label: "Total Sales Closed", value: RE_SALESPEOPLE.reduce((s, sp) => s + sp.totalSales, 0) },
          { label: "Total Revenue", value: fmtNPR(RE_SALESPEOPLE.reduce((s, sp) => s + sp.totalRevenue, 0), true) },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm text-center">
            <div className="text-2xl font-extrabold text-[#000080]">{k.value}</div>
            <div className="text-xs text-slate-500 mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Salesperson Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {RE_SALESPEOPLE.sort((a, b) => b.totalRevenue - a.totalRevenue).map((sp, idx) => {
          const myUnits = APARTMENT_UNITS.filter(a => a.salespersonId === sp.id);
          const myVisits = CLIENT_VISITS.filter(v => v.salespersonId === sp.id);
          const mySold = myUnits.filter(a => a.status === "sold").length;
          const myAvailable = myUnits.filter(a => a.status === "available").length;
          const myRevenue = myUnits.filter(a => a.status === "sold" || a.status === "reserved").reduce((s, a) => s + a.paidAmount, 0);

          return (
            <div key={sp.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              {/* Card header */}
              <div className={cn("p-4 text-white relative", idx === 0 ? "bg-gradient-to-r from-[#000080] to-blue-600" : idx === 1 ? "bg-gradient-to-r from-emerald-700 to-emerald-500" : "bg-gradient-to-r from-slate-700 to-slate-500")}>
                {idx === 0 && (
                  <div className="absolute top-3 right-3">
                    <Star size={16} className="text-yellow-300 fill-yellow-300" />
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-extrabold">
                    {sp.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-base">{sp.name}</div>
                    <div className="text-xs text-white/70">
                      {idx === 0 ? "🏆 Top Performer" : `Rank #${idx + 1}`}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="p-4 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-slate-50 rounded-xl p-2">
                    <div className="text-lg font-extrabold text-[#000080]">{sp.totalSales}</div>
                    <div className="text-[10px] text-slate-500">Sales</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-2">
                    <div className="text-lg font-extrabold text-[#000080]">{sp.visitsThisMonth}</div>
                    <div className="text-[10px] text-slate-500">Visits</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-2">
                    <div className="text-lg font-extrabold text-[#000080]">{sp.conversionRate}%</div>
                    <div className="text-[10px] text-slate-500">Conv. Rate</div>
                  </div>
                </div>

                <div className="text-sm">
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-500 text-xs">Revenue Collected</span>
                    <span className="text-xs font-bold text-emerald-700">{fmtNPR(myRevenue, true)}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${Math.min(100, (myRevenue / (sp.totalRevenue || 1)) * 100)}%` }} />
                  </div>
                </div>

                {/* Assigned apartments */}
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Assigned Apartments</div>
                  <div className="space-y-1.5">
                    {myUnits.map((u) => (
                      <div key={u.id} className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 truncate">
                          <Building size={10} className="text-slate-400 flex-shrink-0" />
                          <span className="truncate">{u.name}</span>
                        </span>
                        <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase ml-1 flex-shrink-0",
                          u.status === "sold" ? "bg-blue-100 text-blue-700" :
                          u.status === "reserved" ? "bg-amber-100 text-amber-700" :
                          "bg-emerald-100 text-emerald-700"
                        )}>
                          {u.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div className="pt-3 border-t border-slate-100 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Phone size={11} className="text-slate-400" />
                    {sp.phone}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Mail size={11} className="text-slate-400" />
                    {sp.email}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-[#000080]">Performance Leaderboard</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Rank</th>
                <th className="px-4 py-3 text-left">Salesperson</th>
                <th className="px-4 py-3 text-center">Total Sales</th>
                <th className="px-4 py-3 text-center">Visits / Month</th>
                <th className="px-4 py-3 text-center">Conversions</th>
                <th className="px-4 py-3 text-right">Total Revenue</th>
                <th className="px-4 py-3 text-center">Conv. Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RE_SALESPEOPLE.sort((a, b) => b.totalRevenue - a.totalRevenue).map((sp, idx) => (
                <tr key={sp.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <span className={cn("w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold",
                      idx === 0 ? "bg-yellow-100 text-yellow-700" : idx === 1 ? "bg-slate-200 text-slate-600" : "bg-amber-50 text-amber-600"
                    )}>
                      {idx + 1}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">{sp.avatar}</div>
                      <span className="font-semibold">{sp.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center font-bold">{sp.totalSales}</td>
                  <td className="px-4 py-3 text-center">{sp.visitsThisMonth}</td>
                  <td className="px-4 py-3 text-center text-emerald-700 font-bold">{sp.conversionsThisMonth}</td>
                  <td className="px-4 py-3 text-right font-bold text-[#000080]">{fmtNPR(sp.totalRevenue, true)}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full", sp.conversionRate >= 15 ? "bg-emerald-100 text-emerald-700" : sp.conversionRate >= 10 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700")}>
                      {sp.conversionRate}%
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

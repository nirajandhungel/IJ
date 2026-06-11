import React from "react";
import { BUSINESSES } from "../../data/mockData";
import {
  APARTMENT_UNITS, CLIENT_VISITS, RE_SALESPEOPLE,
  getRealEstateKPIs, getTopSalesperson,
} from "../../data/realEstateMockData";
import { fmtNPR, cn } from "../../lib/utils";
import { useAppStore } from "../../store/useAppStore";

const BIZ = BUSINESSES.find((b) => b.id === "b3")!;

const STATUS_STYLE: Record<string, string> = {
  available: "text-emerald-700 bg-emerald-50 border-emerald-200",
  sold: "text-blue-700 bg-blue-50 border-blue-200",
  reserved: "text-amber-700 bg-amber-50 border-amber-200",
  under_construction: "text-slate-600 bg-slate-50 border-slate-200",
};

const FEEDBACK_STYLE: Record<string, string> = {
  interested: "text-emerald-700 bg-emerald-50 border-emerald-200",
  not_interested: "text-red-700 bg-red-50 border-red-200",
  negotiating: "text-amber-700 bg-amber-50 border-amber-200",
  follow_up_required: "text-blue-700 bg-blue-50 border-blue-200",
};

const FEEDBACK_LABEL: Record<string, string> = {
  interested: "Interested",
  not_interested: "Not Interested",
  negotiating: "Negotiating",
  follow_up_required: "Follow-up Required",
};

export default function REDashboard() {
  const { setPage } = useAppStore();
  const kpis = getRealEstateKPIs();
  const topSP = getTopSalesperson();

  const recentVisits = [...CLIENT_VISITS]
    .sort((a, b) => b.visitDate.localeCompare(a.visitDate))
    .slice(0, 5);

  const overdueUnits = APARTMENT_UNITS.filter((a) =>
    a.installments.some(
      (i) => i.status === "partial" && i.dueDate && new Date(i.dueDate) < new Date()
    )
  );

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">

      {/* Business Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#000080]">{BIZ.name}</h2>
          <p className="text-sm text-slate-500 font-medium">Real Estate Sales ERP · Lalitpur · Est. {BIZ.established}</p>
        </div>
        <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          +{BIZ.growth}% YTD
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Apartments",
            value: kpis.total.toString(),
            sub: `${kpis.sold} sold · ${kpis.available} available`,
          },
          {
            label: "Revenue Generated",
            value: fmtNPR(kpis.totalRevenueGenerated, true),
            sub: `of ${fmtNPR(kpis.totalRevenuePotential, true)} total`,
          },
          {
            label: "Pending Collections",
            value: fmtNPR(kpis.totalPending, true),
            sub: `${kpis.overdueInstallments} overdue installment(s)`,
            alert: kpis.overdueInstallments > 0,
          },
          {
            label: "Conversion Rate",
            value: `${kpis.conversionRate}%`,
            sub: `${kpis.conversions} of ${kpis.totalVisits} visits`,
          },
        ].map((k) => (
          <div
            key={k.label}
            className={cn(
              "bg-white rounded-xl border p-4",
              k.alert ? "border-amber-300" : "border-slate-200"
            )}
          >
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">{k.label}</div>
            <div className="text-2xl font-extrabold text-[#000080]">{k.value}</div>
            <div className={cn("text-xs mt-1", k.alert ? "text-amber-600 font-semibold" : "text-slate-400")}>
              {k.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Inventory Status */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
            Inventory Status
          </div>
          <div className="space-y-3">
            {[
              { label: "Sold", count: kpis.sold, bar: "bg-blue-500" },
              { label: "Available", count: kpis.available, bar: "bg-emerald-500" },
              { label: "Reserved", count: kpis.reserved, bar: "bg-amber-400" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="text-sm text-slate-600 w-20">{s.label}</span>
                <div className="flex-1 bg-slate-100 rounded-full h-2">
                  <div
                    className={cn("h-2 rounded-full", s.bar)}
                    style={{ width: `${(s.count / kpis.total) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-slate-800 w-4 text-right">{s.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <div className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">Top Salesperson</div>
            <div className="text-sm font-bold text-slate-800">{topSP.name}</div>
            <div className="text-xs text-slate-400">{fmtNPR(topSP.totalRevenue, true)} total revenue</div>
          </div>
        </div>

        {/* Properties Overview */}
        <div className="bg-white rounded-xl border border-slate-200 lg:col-span-2">
          <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Properties Overview</span>
            <button onClick={() => setPage("apartment-properties")} className="text-xs text-[#000080] font-semibold hover:underline">
              View all
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {APARTMENT_UNITS.slice(0, 5).map((apt) => (
              <div key={apt.id} className="flex items-center gap-4 px-4 py-3 hover:bg-slate-50 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-800 truncate">{apt.name}</div>
                  <div className="text-xs text-slate-400">{apt.type} · {apt.area} sqft · {apt.salespersonName}</div>
                </div>
                <div className="text-sm font-bold text-[#000080] flex-shrink-0">{fmtNPR(apt.totalValue, true)}</div>
                <span className={cn(
                  "text-[10px] font-semibold px-2 py-0.5 rounded border uppercase tracking-wide flex-shrink-0",
                  STATUS_STYLE[apt.status]
                )}>
                  {apt.status.replace(/_/g, " ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Recent Visits */}
        <div className="bg-white rounded-xl border border-slate-200">
          <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Recent Client Visits</span>
            <button onClick={() => setPage("apartment-clients")} className="text-xs text-[#000080] font-semibold hover:underline">
              View all
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {recentVisits.map((v) => (
              <div key={v.id} className="flex items-center gap-3 px-4 py-3">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-800">{v.clientName}</div>
                  <div className="text-xs text-slate-400 truncate">{v.apartmentName} · {v.visitDate}</div>
                </div>
                <span className={cn(
                  "text-[10px] font-semibold px-2 py-0.5 rounded border uppercase tracking-wide flex-shrink-0",
                  FEEDBACK_STYLE[v.feedback]
                )}>
                  {FEEDBACK_LABEL[v.feedback]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Installment Alerts */}
        <div className="bg-white rounded-xl border border-slate-200">
          <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Installment Alerts</span>
            <button onClick={() => setPage("apartment-payments")} className="text-xs text-[#000080] font-semibold hover:underline">
              View all
            </button>
          </div>
          {overdueUnits.length === 0 ? (
            <div className="px-4 py-8 text-center text-slate-400 text-sm">
              All installments are on track.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {overdueUnits.map((apt) => {
                const partial = apt.installments.find(
                  (i) => i.status === "partial" && i.dueDate && new Date(i.dueDate) < new Date()
                );
                return (
                  <div key={apt.id} className="flex items-center gap-3 px-4 py-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-800">{apt.name}</div>
                      <div className="text-xs text-slate-400">{apt.clientName}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xs font-bold text-amber-600">Partial — Overdue</div>
                      <div className="text-xs text-slate-400">
                        {fmtNPR(partial ? partial.amount - partial.paidAmount : 0)} remaining
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
          This Week — Activity Log
        </div>
        <div className="relative pl-5 space-y-4">
          <div className="absolute left-1.5 top-0 bottom-0 w-px bg-slate-200" />
          {recentVisits.slice(0, 4).map((v) => (
            <div key={v.id} className="relative">
              <div className="absolute -left-3.5 w-2 h-2 rounded-full bg-slate-400 border-2 border-white mt-1.5" />
              <div className="text-[10px] text-slate-400 mb-0.5 uppercase tracking-wide">{v.visitDate}</div>
              <div className="text-sm font-semibold text-slate-800">
                {v.clientName} — {v.apartmentName}
              </div>
              <div className="text-xs text-slate-500">{v.notes.slice(0, 90)}{v.notes.length > 90 ? "…" : ""}</div>
              {v.followUpRequested && v.followUpDate && (
                <div className="text-xs text-[#000080] font-medium mt-0.5">Follow-up: {v.followUpDate}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

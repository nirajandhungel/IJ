import React from "react";
import { Download } from "lucide-react";
import type { Page } from "../../types";
import { BUSINESSES, MONTHLY_DATA, PROPERTIES, TENANTS, RENT_COLLECTIONS, MAINTENANCE, TASKS } from "../../data/mockData";
import BusinessPageShell from "../../components/shared/BusinessPageShell";
import RevenueChart from "../../components/shared/RevenueChart";
import CollectionSummary from "../../components/shared/CollectionSummary";
import { fmtNPR, pct, cn, riskColor } from "../../lib/utils";
import Tasks from "../tasks/Tasks";

const BIZ = BUSINESSES.find((b) => b.id === "b3")!;

interface Props { page: Page; }

export default function ApartmentPages({ page }: Props) {
  const monthly = MONTHLY_DATA.b3;
  const occupied = PROPERTIES.filter((p) => p.status === "occupied").length;
  const occupancyRate = pct(occupied, PROPERTIES.length);
  const rentCollected = RENT_COLLECTIONS.reduce((a, r) => a + r.collected, 0);
  const rentTarget = RENT_COLLECTIONS.reduce((a, r) => a + r.amount, 0);
  const maintenanceCost = MAINTENANCE.reduce((a, m) => a + m.cost, 0);
  const noi = BIZ.profit;

  if (page === "apartment-overview") {
    return (
      <BusinessPageShell business={BIZ} kpis={[
        { label: "Occupancy Rate", value: `${occupancyRate}%` },
        { label: "Rent Collection Rate", value: `${pct(rentCollected, rentTarget)}%` },
        { label: "NOI", value: fmtNPR(noi, true) },
        { label: "Maintenance Cost", value: fmtNPR(maintenanceCost, true) },
      ]}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <RevenueChart data={monthly} title="Revenue Trend" />
          <CollectionSummary target={BIZ.collectionTarget} achieved={BIZ.collectionAchieved} outstanding={BIZ.outstandingReceivables} label="Rent Collection" />
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "apartment-properties") {
    return (
      <BusinessPageShell business={BIZ}>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Properties ({PROPERTIES.length} units)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROPERTIES.map((p) => (
            <div key={p.id} className="border border-slate-200 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="font-bold text-lg">Unit {p.unitNumber}</div>
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                  p.status === "occupied" ? "bg-emerald-100 text-emerald-700" : p.status === "vacant" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                )}>{p.status}</span>
              </div>
              <div className="text-sm text-slate-600">{p.type} · Floor {p.floor} · {p.area} sqft</div>
              <div className="text-sm font-bold mt-2">{fmtNPR(p.monthlyRent)}/mo</div>
              {p.tenantName && <div className="text-xs text-slate-500 mt-1">Tenant: {p.tenantName}</div>}
            </div>
          ))}
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "apartment-tenants") {
    return (
      <BusinessPageShell business={BIZ}>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Tenants</h3>
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left">Tenant</th>
                <th className="px-4 py-3 text-left">Unit</th>
                <th className="px-4 py-3 text-right">Rent</th>
                <th className="px-4 py-3 text-right">Outstanding</th>
                <th className="px-4 py-3 text-center">Payment History</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TENANTS.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3"><div className="font-medium">{t.name}</div><div className="text-xs text-slate-500">{t.phone}</div></td>
                  <td className="px-4 py-3">{t.unitNumber}</td>
                  <td className="px-4 py-3 text-right">{fmtNPR(t.monthlyRent)}</td>
                  <td className="px-4 py-3 text-right font-bold text-red-600">{t.outstandingRent ? fmtNPR(t.outstandingRent) : "—"}</td>
                  <td className="px-4 py-3 text-center capitalize">{t.paymentHistory}</td>
                  <td className="px-4 py-3 text-center"><span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 uppercase">{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "apartment-rent") {
    return (
      <BusinessPageShell business={BIZ}>
        <CollectionSummary target={rentTarget} achieved={rentCollected} outstanding={rentTarget - rentCollected} label="June Rent Collection" />
        <div className="mt-5 overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
              <tr><th className="px-4 py-3 text-left">Tenant</th><th className="px-4 py-3 text-left">Unit</th><th className="px-4 py-3 text-right">Amount</th><th className="px-4 py-3 text-right">Collected</th><th className="px-4 py-3 text-center">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RENT_COLLECTIONS.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium">{r.tenantName}</td>
                  <td className="px-4 py-3">{r.unitNumber}</td>
                  <td className="px-4 py-3 text-right">{fmtNPR(r.amount)}</td>
                  <td className="px-4 py-3 text-right text-emerald-700 font-bold">{fmtNPR(r.collected)}</td>
                  <td className="px-4 py-3 text-center"><span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", r.status === "paid" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700")}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "apartment-maintenance") {
    return (
      <BusinessPageShell business={BIZ}>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Maintenance Requests</h3>
        <div className="space-y-3">
          {MAINTENANCE.map((m) => (
            <div key={m.id} className="border border-slate-200 rounded-xl p-4 flex justify-between">
              <div>
                <div className="font-bold">Unit {m.unitNumber} — {m.issue}</div>
                <div className="text-sm text-slate-500">Reported {m.reportedDate} · {m.tenantName}</div>
              </div>
              <div className="text-right">
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", m.priority === "high" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700")}>{m.priority}</span>
                <div className="text-sm font-bold mt-1">{m.cost ? fmtNPR(m.cost) : "TBD"}</div>
              </div>
            </div>
          ))}
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "apartment-tasks") {
    return (
      <BusinessPageShell business={BIZ}>
        <div className="-mx-5 -mt-5">
          <Tasks businessId={BIZ.id} embedded />
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "apartment-revenue" || page === "apartment-reports") {
    return (
      <BusinessPageShell business={BIZ}>
        {page === "apartment-revenue" ? (
          <RevenueChart data={monthly} title="Revenue & NOI Trend" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {["Occupancy Report", "Rent Collection Summary", "NOI Analysis", "Tenant Turnover", "Maintenance Cost Report"].map((r) => (
              <button key={r} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50">
                <span className="font-semibold text-sm">{r}</span><Download size={16} className="text-slate-400" />
              </button>
            ))}
          </div>
        )}
      </BusinessPageShell>
    );
  }

  return null;
}

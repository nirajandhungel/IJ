import React from "react";
import { Download, Plus, Filter } from "lucide-react";
import type { Page } from "../../types";
import { useAppStore } from "../../store/useAppStore";
import {
  BUSINESSES, MONTHLY_DATA, LAB_CLIENTS, SALESPEOPLE, AGING_DATA,
  LAB_SALES, LAB_COLLECTIONS, TASKS,
} from "../../data/mockData";
import BusinessPageShell from "../../components/shared/BusinessPageShell";
import RevenueChart from "../../components/shared/RevenueChart";
import AgingTable from "../../components/shared/AgingTable";
import CollectionSummary from "../../components/shared/CollectionSummary";
import ClientTable from "../../components/shared/ClientTable";
import SalespersonCard from "../../components/shared/SalespersonCard";
import TargetProgressBar from "../../components/shared/TargetProgressBar";
import KpiCard from "../../components/shared/KpiCard";
import { fmtNPR, pct, cn, priorityColor, taskTypeLabel } from "../../lib/utils";
import Tasks from "../tasks/Tasks";

const BIZ = BUSINESSES.find((b) => b.id === "b1")!;

interface Props { page: Page; }

export default function LabPages({ page }: Props) {
  const { currentRole, currentUser } = useAppStore();
  const spId = currentUser.salespersonId;
  const isSalesperson = currentRole === "salesperson" && spId;
  const monthly = MONTHLY_DATA.b1;
  const tasks = TASKS.filter((t) => t.businessId === "b1" && (!isSalesperson || t.assigneeId === spId));
  const clients = isSalesperson ? LAB_CLIENTS.filter((c) => c.assignedSalespersonId === spId) : LAB_CLIENTS;
  const sales = isSalesperson ? LAB_SALES.filter((s) => s.salespersonId === spId) : LAB_SALES;
  const collections = isSalesperson ? LAB_COLLECTIONS.filter((c) => c.salespersonId === spId) : LAB_COLLECTIONS;
  const aging = isSalesperson ? AGING_DATA.filter((a) => a.salesperson === currentUser.name) : AGING_DATA;
  const sortedSalespeople = [...SALESPEOPLE].sort((a, b) => b.monthlyRevenue - a.monthlyRevenue);

  const ownerKpis = [
    { label: "YTD Revenue", value: fmtNPR(BIZ.ytdRevenue, true) },
    { label: "YTD Profit", value: fmtNPR(BIZ.ytdProfit, true) },
    { label: "Outstanding Receivables", value: fmtNPR(BIZ.outstandingReceivables, true), alert: true },
    { label: "Aging Exposure (90+)", value: fmtNPR(AGING_DATA.reduce((a, r) => a + r.days90plus, 0), true), alert: true },
  ];

  if (page === "lab-overview") {
    return (
      <BusinessPageShell business={BIZ} kpis={currentRole === "owner" || currentRole === "gm" ? [
        { label: "Monthly Revenue", value: fmtNPR(BIZ.revenue, true) },
        { label: "EBITDA", value: fmtNPR(BIZ.ebitda, true) },
        { label: "Collection Achievement", value: `${pct(BIZ.collectionAchieved, BIZ.collectionTarget)}%` },
        { label: "Sales Achievement", value: `${pct(BIZ.revenue, BIZ.revenueTarget)}%` },
        ...ownerKpis,
      ].slice(0, 4) : undefined}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 border border-slate-200 rounded-xl p-5 bg-slate-50/50">
            <RevenueChart data={monthly} showCollections title="Revenue & Collection Trend" subtitle="6-month performance" />
          </div>
          <div className="space-y-4">
            <CollectionSummary target={BIZ.collectionTarget} achieved={BIZ.collectionAchieved} outstanding={BIZ.outstandingReceivables} />
            <div className="border border-slate-200 rounded-xl p-4">
              <div className="text-sm font-bold text-slate-800 mb-3">Top Clients</div>
              {[...LAB_CLIENTS].sort((a, b) => b.totalRevenue - a.totalRevenue).slice(0, 4).map((c) => (
                <div key={c.id} className="flex justify-between text-sm py-2 border-b border-slate-100 last:border-0">
                  <span className="font-medium">{c.name}</span>
                  <span className="font-bold">{fmtNPR(c.totalRevenue, true)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {(currentRole === "owner" || currentRole === "gm") && (
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="border border-slate-200 rounded-xl p-4">
              <div className="text-sm font-bold mb-3">Top Salespersons</div>
              {sortedSalespeople.slice(0, 3).map((sp, i) => (
                <div key={sp.id} className="flex justify-between text-sm py-2 border-b border-slate-100 last:border-0">
                  <span>#{i + 1} {sp.name}</span>
                  <span className="font-bold">{fmtNPR(sp.monthlyRevenue, true)}</span>
                </div>
              ))}
            </div>
            <div className="border border-slate-200 rounded-xl p-4">
              <div className="text-sm font-bold mb-3">Revenue Forecast</div>
              <div className="text-2xl font-extrabold text-[#000080]">{fmtNPR(4900000, true)}</div>
              <div className="text-xs text-slate-500 mt-1">Projected month-end based on current run rate</div>
              <div className="mt-3 text-sm font-bold">Collection Forecast: {fmtNPR(4100000, true)}</div>
            </div>
          </div>
        )}
      </BusinessPageShell>
    );
  }

  if (page === "lab-sales") {
    const totalSales = sales.reduce((a, s) => a + s.amount, 0);
    const collectedSales = sales.filter((s) => s.status === "collected").reduce((a, s) => a + s.amount, 0);
    
    return (
      <BusinessPageShell business={BIZ}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <KpiCard label="Total Sales" value={fmtNPR(totalSales, true)} color="#000080" />
          <KpiCard label="Collected Sales" value={fmtNPR(collectedSales, true)} color="#059669" />
          <KpiCard label="Pending Invoices" value={fmtNPR(totalSales - collectedSales, true)} color="#D97706" />
          <KpiCard label="Total Invoices" value={String(sales.length)} color="#4F46E5" />
        </div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#000080]">Sales Records</h3>
          <button className="flex items-center gap-2 text-sm font-semibold bg-blue-50 px-3 py-1.5 rounded-lg text-[#000080]"><Filter size={14} /> Filter</button>
        </div>
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Client</th>
                <th className="px-4 py-3 text-left">Salesperson</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sales.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-500">{s.date}</td>
                  <td className="px-4 py-3 font-medium">{s.clientName}</td>
                  <td className="px-4 py-3">{s.salespersonName}</td>
                  <td className="px-4 py-3 text-right font-bold">{fmtNPR(s.amount, true)}</td>
                  <td className="px-4 py-3 text-center"><span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 uppercase">{s.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "lab-collections") {
    return (
      <BusinessPageShell business={BIZ}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          <CollectionSummary target={BIZ.collectionTarget} achieved={BIZ.collectionAchieved} outstanding={BIZ.outstandingReceivables} />
          <div className="border border-slate-200 rounded-xl p-5">
            <RevenueChart data={monthly} showCollections type="bar" title="Collection Trend" />
          </div>
        </div>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Recent Collections</h3>
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Client</th>
                <th className="px-4 py-3 text-left">Method</th>
                <th className="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {collections.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-500">{c.date}</td>
                  <td className="px-4 py-3 font-medium">{c.clientName}</td>
                  <td className="px-4 py-3 capitalize">{c.method.replace("_", " ")}</td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700">{fmtNPR(c.amount, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "lab-aging") {
    const totalExposure = aging.reduce((a, r) => a + r.total, 0);
    const days90plus = aging.reduce((a, r) => a + r.days90plus, 0);
    return (
      <BusinessPageShell business={BIZ}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <KpiCard label="Total AR Exposure" value={fmtNPR(totalExposure, true)} color="#000080" />
          <KpiCard label="At Risk (90+ Days)" value={fmtNPR(days90plus, true)} alert />
          <KpiCard label="Collection Rate" value={`${pct(BIZ.collectionAchieved, BIZ.collectionTarget)}%`} color="#059669" />
        </div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#000080]">Accounts Receivable Aging</h3>
          <button className="flex items-center gap-2 text-sm font-semibold bg-blue-50 px-3 py-1.5 rounded-lg text-[#000080]"><Download size={14} /> Export</button>
        </div>
        <AgingTable data={aging} />
      </BusinessPageShell>
    );
  }

  if (page === "lab-clients") {
    const totalRevenue = clients.reduce((a, c) => a + c.totalRevenue, 0);
    return (
      <BusinessPageShell business={BIZ}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <KpiCard label="Total Clients" value={String(clients.length)} color="#000080" />
          <KpiCard label="Client Revenue" value={fmtNPR(totalRevenue, true)} color="#059669" />
          <KpiCard label="Active Clients" value={String(clients.filter((c) => c.status === "active").length)} color="#4F46E5" />
          <KpiCard label="Critical Risk" value={String(clients.filter((c) => c.riskLevel === "critical").length)} alert />
        </div>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Client Portfolio</h3>
        <ClientTable clients={clients} />
      </BusinessPageShell>
    );
  }

  if (page === "lab-team") {
    return (
      <BusinessPageShell business={BIZ}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#000080]">Sales Team ({SALESPEOPLE.length})</h3>
          {(currentRole === "owner" || currentRole === "manager") && (
            <button className="flex items-center gap-2 text-sm font-semibold bg-[#000080] text-white px-3 py-1.5 rounded-lg"><Plus size={14} /> Add Salesperson</button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sortedSalespeople.map((sp, i) => <SalespersonCard key={sp.id} person={sp} rank={i + 1} />)}
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "lab-targets") {
    const revPct = pct(BIZ.revenue, BIZ.revenueTarget);
    const colPct = pct(BIZ.collectionAchieved, BIZ.collectionTarget);

    return (
      <BusinessPageShell business={BIZ}>
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Laboratory · June 2026</div>
            <h3 className="text-base font-bold text-slate-900">Targets &amp; Achievement</h3>
          </div>
          <div className="text-xs text-slate-400">Month-to-date performance</div>
        </div>

        {/* Business-level Target Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Revenue Target */}
          <div className="border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Revenue Target</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded border ${revPct >= 100 ? "bg-slate-50 text-slate-700 border-slate-200" : revPct >= 80 ? "bg-slate-50 text-slate-600 border-slate-200" : "bg-red-50 text-red-700 border-red-200"}`}>
                {revPct}%
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-xl font-bold text-slate-900">{fmtNPR(BIZ.revenue, true)}</span>
              <span className="text-sm text-slate-400">/ {fmtNPR(BIZ.revenueTarget, true)}</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-[#000080] transition-all"
                style={{ width: `${Math.min(revPct, 100)}%` }}
              />
            </div>
            <div className="text-xs text-slate-400 mt-1.5">Remaining: {fmtNPR(Math.max(0, BIZ.revenueTarget - BIZ.revenue), true)}</div>
          </div>

          {/* Collection Target */}
          <div className="border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Collection Target</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded border ${colPct >= 100 ? "bg-slate-50 text-slate-700 border-slate-200" : colPct >= 80 ? "bg-slate-50 text-slate-600 border-slate-200" : "bg-red-50 text-red-700 border-red-200"}`}>
                {colPct}%
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-xl font-bold text-slate-900">{fmtNPR(BIZ.collectionAchieved, true)}</span>
              <span className="text-sm text-slate-400">/ {fmtNPR(BIZ.collectionTarget, true)}</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-[#000080] transition-all"
                style={{ width: `${Math.min(colPct, 100)}%` }}
              />
            </div>
            <div className="text-xs text-slate-400 mt-1.5">Remaining: {fmtNPR(Math.max(0, BIZ.collectionTarget - BIZ.collectionAchieved), true)}</div>
          </div>
        </div>

        {/* Salesperson Targets Table */}
        <div>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Salesperson Targets</div>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Salesperson</th>
                  <th className="px-4 py-2.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Sales Target</th>
                  <th className="px-4 py-2.5 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Achieved</th>
                  <th className="px-4 py-2.5 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-36">Progress</th>
                  <th className="px-4 py-2.5 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-16">%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SALESPEOPLE.map((sp) => {
                  const sPct = Math.min(Math.round((sp.monthlyRevenue / sp.monthlySalesTarget) * 100), 100);
                  return (
                    <tr key={sp.id} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-800">{sp.name}</div>
                        <div className="text-xs text-slate-400">{sp.territory}</div>
                      </td>
                      <td className="px-4 py-3 text-right text-slate-500">{fmtNPR(sp.monthlySalesTarget, true)}</td>
                      <td className="px-4 py-3 text-right font-semibold text-slate-800">{fmtNPR(sp.monthlyRevenue, true)}</td>
                      <td className="px-4 py-3">
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={cn("h-full rounded-full", sPct >= 100 ? "bg-[#000080]" : sPct >= 80 ? "bg-slate-500" : "bg-red-400")}
                            style={{ width: `${sPct}%` }}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={cn("text-xs font-semibold", sPct >= 100 ? "text-slate-800" : sPct >= 80 ? "text-slate-600" : "text-red-600")}>
                          {sPct}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "lab-tasks") {
    return (
      <BusinessPageShell business={BIZ}>
        <div className="-mx-5 -mt-5">
          <Tasks businessId={BIZ.id} embedded />
        </div>
      </BusinessPageShell>
    );
  }

  if (page === "lab-reports") {
    return (
      <BusinessPageShell business={BIZ}>
        <h3 className="text-lg font-bold text-[#000080] mb-4">Laboratory Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {["Sales Performance Report", "Collection Analysis", "Aging Summary", "Territory Performance", "Client Acquisition Report", "Monthly Executive Summary"].map((r) => (
            <button key={r} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
              <span className="font-semibold text-sm">{r}</span>
              <Download size={16} className="text-slate-400" />
            </button>
          ))}
        </div>
      </BusinessPageShell>
    );
  }

  return null;
}

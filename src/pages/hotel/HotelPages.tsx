import React from "react";
import { Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { Page } from "../../types";
import { BUSINESSES, HOTEL_METRICS, HOTEL_DEPARTMENTS } from "../../data/mockData";
import BusinessPageShell from "../../components/shared/BusinessPageShell";
import RevenueChart from "../../components/shared/RevenueChart";
import { fmtNPR, pct } from "../../lib/utils";
import Tasks from "../tasks/Tasks";

const BIZ = BUSINESSES.find((b) => b.id === "b4")!;
const latest = HOTEL_METRICS[HOTEL_METRICS.length - 1];

interface Props { page: Page; }

const TOOLTIP = { contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, fontSize: 12 } };

export default function HotelPages({ page }: Props) {
  const shell = (children: React.ReactNode, kpis?: { label: string; value: string }[]) => (
    <BusinessPageShell business={BIZ} readOnly kpis={kpis ?? [
      { label: "Occupancy %", value: `${latest.occupancyPct}%` },
      { label: "ADR", value: fmtNPR(latest.adr) },
      { label: "RevPAR", value: fmtNPR(latest.revpar) },
      { label: "GOPPAR", value: fmtNPR(latest.goppar) },
    ]}>{children}</BusinessPageShell>
  );

  if (page === "hotel-overview") {
    return shell(
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RevenueChart data={HOTEL_METRICS.map((m) => ({ month: m.month, revenue: m.revenue, expenses: 0, profit: m.profit, ebitda: m.profit, collections: m.revenue, target: 0 }))} title="Revenue & Profit" />
        <div className="border border-slate-200 rounded-xl p-5">
          <div className="text-sm font-bold mb-4">Key Metrics — June</div>
          <div className="space-y-3">
            {[
              ["Rooms Sold", `${latest.soldRooms} / ${latest.availableRooms}`],
              ["Occupancy", `${latest.occupancyPct}%`],
              ["ADR", fmtNPR(latest.adr)],
              ["RevPAR", fmtNPR(latest.revpar)],
              ["Monthly Revenue", fmtNPR(latest.revenue, true)],
              ["Monthly Profit", fmtNPR(latest.profit, true)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm py-1 border-b border-slate-100 last:border-0">
                <span className="text-slate-500">{k}</span><span className="font-bold">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>,
      [
        { label: "Monthly Revenue", value: fmtNPR(BIZ.revenue, true) },
        { label: "Monthly Profit", value: fmtNPR(BIZ.profit, true) },
        { label: "Occupancy %", value: `${latest.occupancyPct}%` },
        { label: "RevPAR", value: fmtNPR(latest.revpar) },
      ]
    );
  }

  if (page === "hotel-revenue") {
    return shell(<RevenueChart data={HOTEL_METRICS.map((m) => ({ month: m.month, revenue: m.revenue, expenses: 0, profit: m.profit, ebitda: m.profit, collections: m.revenue, target: 0 }))} type="bar" title="Monthly Revenue" />);
  }

  if (page === "hotel-occupancy") {
    return shell(
      <div>
        <div className="text-sm font-bold mb-4">Occupancy Trend</div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={HOTEL_METRICS}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} width={40} />
            <Tooltip {...TOOLTIP} formatter={(v: number) => [`${v}%`, "Occupancy"]} />
            <Bar dataKey="occupancyPct" fill="#D97706" name="Occupancy %" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (page === "hotel-departments") {
    return shell(
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3 text-left">Department</th>
              <th className="px-4 py-3 text-right">Revenue</th>
              <th className="px-4 py-3 text-right">Expenses</th>
              <th className="px-4 py-3 text-right">Profit</th>
              <th className="px-4 py-3 text-center">Headcount</th>
              <th className="px-4 py-3 text-center">Achievement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {HOTEL_DEPARTMENTS.map((d) => (
              <tr key={d.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">{d.name}</td>
                <td className="px-4 py-3 text-right">{fmtNPR(d.revenue, true)}</td>
                <td className="px-4 py-3 text-right">{fmtNPR(d.expenses, true)}</td>
                <td className="px-4 py-3 text-right font-bold text-emerald-700">{fmtNPR(d.profit, true)}</td>
                <td className="px-4 py-3 text-center">{d.headcount}</td>
                <td className="px-4 py-3 text-center font-bold">{d.achievementPct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (page === "hotel-tasks") {
    return shell(
      <div className="-mx-5 -mt-5">
        <Tasks businessId={BIZ.id} embedded />
      </div>
    );
  }

  if (page === "hotel-reports") {
    return shell(
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {["Executive Summary", "Revenue Analysis", "Occupancy Report", "Department P&L", "Forecast vs Actual"].map((r) => (
          <button key={r} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50">
            <span className="font-semibold text-sm">{r}</span><Download size={16} className="text-slate-400" />
          </button>
        ))}
      </div>
    );
  }

  return null;
}

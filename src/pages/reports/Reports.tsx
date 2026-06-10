import React, { useState } from "react";
import { FileText, Download, Eye, BarChart3, Calendar, TrendingUp } from "lucide-react";
import { BUSINESSES, GROUP_MONTHLY } from "../../data/mockData";
import { fmtNPR, pct, cn } from "../../lib/utils";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const REPORT_TYPES = [
  { id: "monthly", label: "Monthly Summary", icon: Calendar, desc: "Full P&L breakdown for June 2025" },
  { id: "weekly", label: "Weekly Report", icon: BarChart3, desc: "Week 24 — June 9–14, 2025" },
  { id: "owner", label: "Owner Briefing", icon: TrendingUp, desc: "Executive summary for Mr. Rabindra Shrestha" },
];

const TOOLTIP_STYLE = {
  contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, fontSize: 12 },
};

export default function Reports() {
  const [activeReport, setActiveReport] = useState<string | null>(null);
  const [generating, setGenerating] = useState<string | null>(null);

  const simulate = async (id: string) => {
    setGenerating(id);
    await new Promise((r) => setTimeout(r, 1200));
    setGenerating(null);
    setActiveReport(id);
  };

  const totalRevenue = BUSINESSES.reduce((a, b) => a + b.revenue, 0);
  const totalExpenses = BUSINESSES.reduce((a, b) => a + b.expenses, 0);
  const totalProfit = BUSINESSES.reduce((a, b) => a + b.profit, 0);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Report Centre</h2>
        <p className="text-sm text-muted mt-0.5">Generate, preview, and export business reports</p>
      </div>

      {/* Report type cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {REPORT_TYPES.map((r) => {
          const Icon = r.icon;
          const isGen = generating === r.id;
          return (
            <div key={r.id} className={cn("card p-5 cursor-pointer hover:shadow-elevated transition-all", activeReport === r.id && "ring-2 ring-blue-500 ring-offset-1")}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Icon size={16} className="text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800 text-sm">{r.label}</div>
                  <div className="text-xs text-muted">{r.desc}</div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => simulate(r.id)}
                  disabled={isGen}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors flex-1 justify-center"
                >
                  <Eye size={12} />
                  {isGen ? "Generating…" : "Preview"}
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 border border-border rounded-lg hover:bg-slate-100 transition-colors">
                  <Download size={12} />
                  Export
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report preview */}
      {activeReport && (
        <div className="card p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
            <div>
              <div className="text-base font-bold text-slate-900">
                {activeReport === "monthly" ? "Monthly Report — June 2025" :
                  activeReport === "weekly" ? "Weekly Report — Week 24" : "Owner Executive Briefing"}
              </div>
              <div className="text-xs text-muted mt-0.5">BusinessSphere Platform · Generated June 14, 2025</div>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border rounded-lg hover:bg-slate-50 transition-colors">
                <Download size={12} /> Export PDF
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border rounded-lg hover:bg-slate-50 transition-colors">
                <Download size={12} /> Export Excel
              </button>
            </div>
          </div>

          {/* Executive summary */}
          <div className="bg-slate-50 rounded-xl p-4 mb-5 border-l-4 border-blue-500">
            <div className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-1.5">Executive Summary</div>
            <p className="text-sm text-slate-700 leading-relaxed">
              The Shrestha Group recorded total revenue of <strong>{fmtNPR(totalRevenue, true)}</strong> in June 2025,
              representing a 4.1% increase over May. Net profit reached <strong>{fmtNPR(totalProfit, true)}</strong> with an
              overall margin of <strong>{pct(totalProfit, totalRevenue)}%</strong>.
              Kathmandu Realty was the standout performer, exceeding its monthly target by 1.7%.
              Nepal Logistics continues to face margin pressure and requires strategic review.
            </p>
          </div>

          {/* Group trend chart */}
          <div className="mb-5">
            <div className="text-sm font-semibold text-slate-800 mb-3">Group Revenue Trend (6 Months)</div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={GROUP_MONTHLY}>
                <defs>
                  <linearGradient id="rep-rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => `${(v / 1000000).toFixed(1)}Cr`} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={40} />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [fmtNPR(v, true)]} />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2} fill="url(#rep-rev)" name="Revenue" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Business table */}
          <div>
            <div className="text-sm font-semibold text-slate-800 mb-3">Business Unit Performance</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {["Business", "Revenue", "Expenses", "Profit", "Margin", "Target", "Achievement"].map((h) => (
                      <th key={h} className="text-left py-2 pr-4 text-[10px] font-semibold text-muted uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BUSINESSES.map((b) => {
                    const margin = pct(b.profit, b.revenue);
                    const achievement = pct(b.revenue, b.target);
                    return (
                      <tr key={b.id} className="border-b border-border last:border-0 hover:bg-slate-50">
                        <td className="py-2.5 pr-4">
                          <div className="flex items-center gap-2">
                            <span>{b.icon}</span>
                            <span className="font-medium text-slate-800">{b.name}</span>
                          </div>
                        </td>
                        <td className="py-2.5 pr-4 font-medium">{fmtNPR(b.revenue, true)}</td>
                        <td className="py-2.5 pr-4 text-muted">{fmtNPR(b.expenses, true)}</td>
                        <td className="py-2.5 pr-4 text-emerald-600 font-medium">{fmtNPR(b.profit, true)}</td>
                        <td className="py-2.5 pr-4 text-slate-700">{margin}%</td>
                        <td className="py-2.5 pr-4 text-muted">{fmtNPR(b.target, true)}</td>
                        <td className="py-2.5 pr-4">
                          <span className={cn("font-bold", achievement >= 100 ? "text-emerald-600" : achievement >= 80 ? "text-blue-600" : "text-amber-600")}>
                            {achievement}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-slate-300 bg-slate-50">
                    <td className="py-2.5 pr-4 font-bold text-slate-800">Group Total</td>
                    <td className="py-2.5 pr-4 font-bold text-slate-800">{fmtNPR(totalRevenue, true)}</td>
                    <td className="py-2.5 pr-4 font-bold text-slate-800">{fmtNPR(totalExpenses, true)}</td>
                    <td className="py-2.5 pr-4 font-bold text-emerald-600">{fmtNPR(totalProfit, true)}</td>
                    <td className="py-2.5 pr-4 font-bold text-slate-800">{pct(totalProfit, totalRevenue)}%</td>
                    <td colSpan={2} />
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

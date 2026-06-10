import React from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Building2, Users, DollarSign, AlertTriangle, Sparkles, ArrowRight } from "lucide-react";
import StatCard from "../../components/ui/StatCard";
import { BUSINESSES, GROUP_MONTHLY, AI_INSIGHTS } from "../../data/mockData";
import { fmtNPR, fmt, pct, cn } from "../../lib/utils";
import { useAppStore } from "../../store/useAppStore";
import BusinessDetail from "../businesses/BusinessDetail";

const COLORS = ["#2563EB", "#7C3AED", "#059669", "#D97706", "#DB2777", "#0891B2"];

const TOOLTIP_STYLE = {
  contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.08)", fontSize: 12 },
  labelStyle: { fontWeight: 600, color: "#0F172A", marginBottom: 4 },
};

export default function Dashboard() {
  const { setPage, currentRole } = useAppStore();

  if (currentRole === "manager" || currentRole === "staff") {
    return <BusinessDetail />;
  }

  const totalRevenue = BUSINESSES.reduce((a, b) => a + b.revenue, 0);
  const totalExpenses = BUSINESSES.reduce((a, b) => a + b.expenses, 0);
  const totalProfit = BUSINESSES.reduce((a, b) => a + b.profit, 0);
  const totalStaff = BUSINESSES.reduce((a, b) => a + b.staff, 0);

  const sorted = [...BUSINESSES].sort((a, b) => b.profit - a.profit);
  const top = sorted[0];
  const worst = [...BUSINESSES].sort((a, b) => a.growth - b.growth)[0];

  const pieData = BUSINESSES.map((b) => ({ name: b.name.split(" ")[0], value: b.revenue }));

  const topAlerts = AI_INSIGHTS.filter((i) => i.type === "risk").slice(0, 2);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Welcome bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Good morning, Rabindra.</h2>
          <p className="text-sm text-muted mt-0.5">Here's your group overview for June 2025.</p>
        </div>
        <button
          onClick={() => setPage("ai")}
          className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors"
        >
          <Sparkles size={14} />
          AI Briefing
        </button>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value={fmtNPR(totalRevenue, true)} growth={4.1} sub="vs last month" icon={<DollarSign size={16} />} color="#2563EB" />
        <StatCard label="Total Expenses" value={fmtNPR(totalExpenses, true)} growth={2.8} sub="vs last month" icon={<TrendingDown size={16} />} color="#EF4444" />
        <StatCard label="Net Profit" value={fmtNPR(totalProfit, true)} growth={5.2} sub="vs last month" icon={<TrendingUp size={16} />} color="#22C55E" />
        <StatCard label="Active Employees" value={fmt(totalStaff)} sub="across 6 businesses" icon={<Users size={16} />} color="#7C3AED" />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Revenue trend */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="section-title">Group Revenue & Profit</div>
              <div className="text-xs text-muted mt-0.5">6-month trend across all businesses</div>
            </div>
            <span className="badge-green">+12.4% YTD</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={GROUP_MONTHLY} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="prof" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [fmtNPR(v, true)]} />
              <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2} fill="url(#rev)" name="Revenue" dot={false} />
              <Area type="monotone" dataKey="profit" stroke="#22C55E" strokeWidth={2} fill="url(#prof)" name="Profit" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue share pie */}
        <div className="card p-5">
          <div className="section-title mb-1">Revenue Share</div>
          <div className="text-xs text-muted mb-4">by business unit</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={52} outerRadius={78} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [fmtNPR(v, true)]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {BUSINESSES.slice(0, 4).map((b, i) => (
              <div key={b.id} className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-muted flex-1 truncate">{b.name.split(" ")[0]}</span>
                <span className="font-medium text-slate-700">{pct(b.revenue, totalRevenue)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Business comparison bar chart + spotlight cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <div className="section-title mb-1">Business Comparison</div>
          <div className="text-xs text-muted mb-4">Revenue vs Expenses — June 2025</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={BUSINESSES.map(b => ({ name: b.name.split(" ")[1] ?? b.name.split(" ")[0], revenue: b.revenue, expenses: b.expenses, profit: b.profit }))} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [fmtNPR(v, true)]} />
              <Bar dataKey="revenue" fill="#DBEAFE" radius={[4, 4, 0, 0]} name="Revenue" />
              <Bar dataKey="expenses" fill="#FEE2E2" radius={[4, 4, 0, 0]} name="Expenses" />
              <Bar dataKey="profit" fill="#D1FAE5" radius={[4, 4, 0, 0]} name="Profit" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Spotlight cards */}
        <div className="space-y-4">
          {/* Top performer */}
          <div className="card p-4 border-l-4 border-l-emerald-500">
            <div className="text-[10px] text-muted uppercase tracking-wide mb-2">⭐ Top Performer</div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{top.icon}</span>
              <div>
                <div className="font-semibold text-slate-800 text-sm">{top.name}</div>
                <div className="text-xs text-muted">{top.type}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <div><div className="text-[10px] text-muted">Profit</div><div className="font-bold text-emerald-600 text-sm">{fmtNPR(top.profit, true)}</div></div>
              <div><div className="text-[10px] text-muted">Margin</div><div className="font-bold text-slate-800 text-sm">{pct(top.profit, top.revenue)}%</div></div>
            </div>
          </div>

          {/* Needs attention */}
          <div className="card p-4 border-l-4 border-l-amber-500">
            <div className="text-[10px] text-muted uppercase tracking-wide mb-2">⚠️ Needs Attention</div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{worst.icon}</span>
              <div>
                <div className="font-semibold text-slate-800 text-sm">{worst.name}</div>
                <div className="text-xs text-muted">{worst.type}</div>
              </div>
            </div>
            <div className="flex gap-3">
              <div><div className="text-[10px] text-muted">Growth</div><div className="font-bold text-red-500 text-sm">{worst.growth}%</div></div>
              <div><div className="text-[10px] text-muted">Margin</div><div className="font-bold text-slate-800 text-sm">{pct(worst.profit, worst.revenue)}%</div></div>
            </div>
          </div>

          {/* AI Alert */}
          <div
            className="card p-4 cursor-pointer hover:shadow-elevated transition-shadow bg-blue-50 border-blue-200"
            onClick={() => setPage("ai")}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-[10px] font-semibold text-blue-700 uppercase tracking-wide flex items-center gap-1">
                <Sparkles size={10} /> AI Alert
              </div>
              <ArrowRight size={12} className="text-blue-500" />
            </div>
            <p className="text-xs text-blue-800 leading-relaxed">
              {topAlerts[0]?.description.slice(0, 90)}…
            </p>
          </div>
        </div>
      </div>

      {/* Business targets summary */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="section-title">Monthly Targets</div>
          <button onClick={() => setPage("kpi")} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">View all <ArrowRight size={11} /></button>
        </div>
        <div className="space-y-3">
          {BUSINESSES.map((b) => {
            const achieved = pct(b.revenue, b.target);
            return (
              <div key={b.id} className="flex items-center gap-4">
                <div className="w-5 h-5 flex items-center justify-center text-sm flex-shrink-0">{b.icon}</div>
                <div className="w-36 text-sm font-medium text-slate-700 truncate">{b.name}</div>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${Math.min(achieved, 100)}%`, backgroundColor: achieved >= 100 ? "#22C55E" : achieved >= 80 ? "#2563EB" : "#F59E0B" }}
                  />
                </div>
                <div className="w-12 text-right text-xs font-semibold" style={{ color: achieved >= 100 ? "#22C55E" : achieved >= 80 ? "#2563EB" : "#F59E0B" }}>
                  {achieved}%
                </div>
                <div className="w-16 text-right text-xs text-muted">{fmtNPR(b.revenue, true)}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

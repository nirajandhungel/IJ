import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, DollarSign, Wallet, AlertTriangle, Target, Sparkles, Banknote } from "lucide-react";
import KpiCard from "../../components/shared/KpiCard";
import RevenueChart from "../../components/shared/RevenueChart";
import AIInsightCard from "../../components/shared/AIInsightCard";
import BusinessPortfolioCard from "../../components/shared/BusinessPortfolioCard";
import { BUSINESSES, GROUP_MONTHLY, AI_INSIGHTS, getPortfolioKPIs } from "../../data/mockData";
import { fmtNPR } from "../../lib/utils";
import { useAppStore } from "../../store/useAppStore";
import Tasks from "../tasks/Tasks";

const COLORS = ["#2563EB", "#7C3AED", "#059669", "#D97706"];
const TOOLTIP = { contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, fontSize: 12 } };

export default function Dashboard() {
  const { setPage } = useAppStore();
  const kpis = getPortfolioKPIs();

  const ebitdaData = BUSINESSES.map((b) => ({ name: b.name.split(" ")[0], ebitda: b.ebitda }));
  const pieData = BUSINESSES.map((b) => ({ name: b.name.split(" ")[0], value: b.revenue }));

  return (
    <div className="p-6 space-y-6 animate-fade-in bg-slate-50 min-h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Good morning, Rabindra.</h2>
          <p className="text-sm font-medium text-slate-500 mt-1">Portfolio executive overview — June 2025 (Baisakh–Ashadh YTD)</p>
        </div>
        <button onClick={() => setPage("intel-ai")} className="flex items-center gap-2 px-4 py-2.5 bg-[#000080] text-white rounded-xl text-sm font-bold shadow-md hover:bg-[#000066] transition-all">
          <Sparkles size={16} className="text-amber-400" /> AI Briefing
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard label="Monthly Revenue" value={fmtNPR(kpis.totalRevenue, true)} growth={4.1} sub="vs last month" icon={<DollarSign size={18} />} />
        <KpiCard label="Monthly Profit" value={fmtNPR(kpis.totalProfit, true)} growth={5.2} sub="vs last month" icon={<TrendingUp size={18} />} />
        <KpiCard label="EBITDA" value={fmtNPR(kpis.totalEbitda, true)} icon={<Banknote size={18} />} color="#059669" />
        <KpiCard label="YTD Revenue" value={fmtNPR(kpis.ytdRevenue, true)} sub="Baisakh 1 → today" icon={<TrendingUp size={18} />} />
        <KpiCard label="YTD Profit" value={fmtNPR(kpis.ytdProfit, true)} icon={<TrendingUp size={18} />} color="#059669" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard label="Collection Achievement" value={`${kpis.collectionAchievementPct}%`} icon={<Wallet size={18} />} color={kpis.collectionAchievementPct >= 85 ? "#059669" : "#D97706"} alert={kpis.collectionAchievementPct < 85} />
        <KpiCard label="Sales Target Achievement" value={`${kpis.salesAchievementPct}%`} icon={<Target size={18} />} />
        <KpiCard label="Outstanding Receivables" value={fmtNPR(kpis.outstanding, true)} icon={<AlertTriangle size={18} />} color="#DC2626" alert />
        <KpiCard label="Aging Exposure (90+)" value={`${kpis.agingExposurePct}%`} sub={fmtNPR(kpis.aging90plus, true)} icon={<AlertTriangle size={18} />} color="#DC2626" alert={kpis.agingExposurePct > 20} />
        <KpiCard label="Cash Position" value={fmtNPR(kpis.cashPosition, true)} icon={<Banknote size={18} />} color="#000080" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm lg:col-span-2">
          <RevenueChart data={GROUP_MONTHLY} showCollections title="Revenue & Profit Trend" subtitle="6-month portfolio performance" height={240} />
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-1">Revenue Distribution</div>
          <div className="text-xs text-slate-500 mb-4">By business unit</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip {...TOOLTIP} formatter={(v: number) => [fmtNPR(v, true)]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {BUSINESSES.map((b, i) => (
              <div key={b.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} /><span>{b.name.split(" ")[0]}</span></div>
                <span className="font-bold">{fmtNPR(b.revenue, true)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Collection Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={GROUP_MONTHLY}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip {...TOOLTIP} formatter={(v: number) => [fmtNPR(v, true)]} />
              <Bar dataKey="collections" fill="#D97706" name="Collections" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill="#E2E8F0" name="Target" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">EBITDA by Business</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ebitdaData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} width={70} />
              <Tooltip {...TOOLTIP} formatter={(v: number) => [fmtNPR(v, true)]} />
              <Bar dataKey="ebitda" fill="#000080" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <div className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Business Units</div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {BUSINESSES.map((b) => <BusinessPortfolioCard key={b.id} business={b} />)}
        </div>
      </div>

      <div>
        <div className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">AI Intelligence</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AI_INSIGHTS.map((insight) => (
            <AIInsightCard key={insight.id} insight={insight} onClick={() => setPage("intel-ai")} />
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Portfolio Task Board</div>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <Tasks embedded />
        </div>
      </div>
    </div>
  );
}

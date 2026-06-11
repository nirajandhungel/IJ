import React from "react";
import { Trophy, TrendingUp, Wallet, Users, Target, AlertTriangle, BarChart2 } from "lucide-react";
import { useAppStore } from "../../../store/useAppStore";
import { SALESPEOPLE } from "../../../data/mockData";
import { fmtNPR, pct, cn } from "../../../lib/utils";
import TargetCard from "../../../components/crm/TargetCard";
import PerformanceChart from "../../../components/crm/PerformanceChart";

export default function SalespersonPerformance() {
  const { currentUser } = useAppStore();
  const spId = currentUser.salespersonId ?? "sp1";
  const sp = SALESPEOPLE.find((s) => s.id === spId)!;
  const ranked = [...SALESPEOPLE].sort((a, b) => b.monthlyCollection - a.monthlyCollection);
  const myRank = ranked.findIndex((s) => s.id === spId) + 1;
  const collectionRatio = sp.monthlyRevenue > 0 ? Math.round((sp.monthlyCollection / sp.monthlyRevenue) * 100) : 0;
  const gapToTarget = Math.max(0, sp.monthlyCollectionTarget - sp.monthlyCollection);

  const chartData = [
    { label: "Jan", sales: 980000,  collection: 820000 },
    { label: "Feb", sales: 1050000, collection: 880000 },
    { label: "Mar", sales: 920000,  collection: 750000 },
    { label: "Apr", sales: 1100000, collection: 900000 },
    { label: "May", sales: 1080000, collection: 850000 },
    { label: "Jun", sales: sp.monthlyRevenue, collection: sp.monthlyCollection },
  ];

  const stats = [
    { l: "Monthly Sales",      v: fmtNPR(sp.monthlyRevenue, true),    icon: TrendingUp, color: "#000080" },
    { l: "Monthly Collection", v: fmtNPR(sp.monthlyCollection, true),  icon: Wallet,     color: "#059669" },
    { l: "Collection Ratio",   v: `${collectionRatio}%`,              icon: BarChart2,  color: "#7C3AED" },
    { l: "Outstanding",        v: fmtNPR(sp.outstandingBalance, true), icon: AlertTriangle, color: "#DC2626" },
    { l: "Client Count",       v: String(sp.clientCount),              icon: Users,      color: "#2563EB" },
    { l: "Gap to Target",      v: fmtNPR(gapToTarget, true),           icon: Target,     color: gapToTarget === 0 ? "#059669" : "#D97706" },
  ];

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Performance</h1>
          <p className="text-sm text-slate-500 mt-1">June 2025 · Rank #{myRank} of {SALESPEOPLE.length}</p>
        </div>
        {/* Rank banner */}
        <div className="flex items-center gap-3 bg-gradient-to-r from-[#000080] to-[#1a1ab0] text-white rounded-xl px-5 py-3">
          <div className="w-10 h-10 rounded-full bg-amber-400 text-[#000080] flex items-center justify-center text-sm font-extrabold">{sp.avatar}</div>
          <div>
            <div className="flex items-center gap-2 font-bold"><Trophy size={15} className="text-amber-400" /> Team Rank #{myRank}</div>
            <div className="text-xs text-white/70 mt-0.5">Forecast: {sp.forecastAchievement}% of target</div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.l} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-1.5 mb-2">
                <Icon size={14} style={{ color: k.color }} />
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">{k.l}</div>
              </div>
              <div className="text-xl font-extrabold" style={{ color: k.color }}>{k.v}</div>
            </div>
          );
        })}
      </div>

      {/* Targets + Chart side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
          <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Target Achievement</h2>
          <TargetCard label="Sales Target" current={sp.monthlyRevenue} target={sp.monthlySalesTarget} pct={sp.salesAchievementPct} />
          <TargetCard
            label="Collection Target"
            current={sp.monthlyCollection}
            target={sp.monthlyCollectionTarget}
            pct={sp.collectionAchievementPct}
            sub={gapToTarget > 0 ? `Need ${fmtNPR(gapToTarget, true)} more to hit target` : "🎉 Target achieved!"}
          />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
          <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-4">6-Month Trend</h2>
          <PerformanceChart data={chartData} />
        </div>
      </div>

      {/* Team leaderboard preview */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Team Ranking</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {ranked.map((s, i) => (
            <div key={s.id} className={cn("flex items-center gap-4 px-5 py-3", s.id === spId && "bg-blue-50")}>
              <span className={cn("text-sm font-bold w-6", i === 0 ? "text-amber-500" : "text-slate-400")}>#{i + 1}</span>
              <div className="w-8 h-8 rounded-full bg-[#000080] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{s.avatar}</div>
              <div className="flex-1 min-w-0">
                <div className={cn("text-sm font-semibold truncate", s.id === spId ? "text-[#000080]" : "text-slate-800")}>{s.name} {s.id === spId && <span className="text-xs text-blue-600">(You)</span>}</div>
                <div className="text-xs text-slate-400">{s.territory}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-emerald-700">{fmtNPR(s.monthlyCollection, true)}</div>
                <div className={cn("text-xs font-bold", s.collectionAchievementPct >= 95 ? "text-emerald-600" : s.collectionAchievementPct >= 80 ? "text-amber-600" : "text-red-600")}>
                  {s.collectionAchievementPct}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React from "react";
import {
  TrendingUp, Wallet, AlertTriangle, Users, Target, UserPlus, MapPin,
  CheckCircle, Phone, MessageCircle, ClipboardList, Download, Send,
} from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { BUSINESSES, SALESPEOPLE, AGING_DATA, LAB_CLIENTS } from "../../data/mockData";
import { fmtNPR, pct, cn, riskColor } from "../../lib/utils";
import TargetProgressBar from "../../components/shared/TargetProgressBar";
import AgingWidget from "../../components/crm/AgingWidget";
import RiskBadge from "../../components/crm/RiskBadge";

const BIZ = BUSINESSES.find((b) => b.id === "b1")!;

function perfTier(sp: typeof SALESPEOPLE[0]) {
  if (sp.collectionAchievementPct >= 95 && sp.salesAchievementPct >= 95) return { label: "Top Performer", color: "bg-emerald-50 border-emerald-200 text-emerald-800" };
  if (sp.collectionAchievementPct >= 80) return { label: "Average", color: "bg-yellow-50 border-yellow-200 text-yellow-800" };
  return { label: "Needs Attention", color: "bg-red-50 border-red-200 text-red-800" };
}

export default function ManagerDashboard() {
  const { setPage } = useAppStore();
  const teamRevenue = SALESPEOPLE.reduce((a, s) => a + s.monthlyRevenue, 0);
  const teamCollection = SALESPEOPLE.reduce((a, s) => a + s.monthlyCollection, 0);
  const teamSalesTarget = SALESPEOPLE.reduce((a, s) => a + s.monthlySalesTarget, 0);
  const teamCollectionTarget = SALESPEOPLE.reduce((a, s) => a + s.monthlyCollectionTarget, 0);
  const outstanding = BIZ.outstandingReceivables;
  const aging90 = AGING_DATA.reduce((a, r) => a + r.days90plus, 0);
  const newClients = SALESPEOPLE.reduce((a, s) => a + s.newClientsThisMonth, 0);
  const activeReps = SALESPEOPLE.filter((s) => s.status === "active").length;
  const sortedTeam = [...SALESPEOPLE].sort((a, b) => b.monthlyRevenue - a.monthlyRevenue);
  const riskClients = [...LAB_CLIENTS].filter((c) => c.outstanding > 0).sort((a, b) => (b.daysOverdue ?? 0) - (a.daysOverdue ?? 0)).slice(0, 6);

  const spAging = SALESPEOPLE.map((sp) => {
    const rows = AGING_DATA.filter((a) => a.salesperson === sp.name);
    return {
      name: sp.name, id: sp.id,
      current: rows.reduce((a, r) => a + r.current, 0),
      d30: rows.reduce((a, r) => a + r.days1_30, 0),
      d60: rows.reduce((a, r) => a + r.days31_60, 0),
      d90: rows.reduce((a, r) => a + r.days61_90 + r.days90plus, 0),
      total: rows.reduce((a, r) => a + r.total, 0),
    };
  });

  return (
    <div className="p-4 md:p-6 space-y-6 animate-fade-in bg-slate-50 min-h-full">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Sales Manager Dashboard</h2>
          <p className="text-sm text-slate-500 mt-1">Dr. Sarah Chen · {activeReps} active reps · Laboratory</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Add Salesperson", icon: UserPlus, action: () => setPage("lab-team") },
            { label: "Set Targets", icon: Target, action: () => setPage("lab-targets") },
            { label: "Data Entry", icon: ClipboardList, action: () => setPage("ops-dataentry") },
            { label: "Bulk WhatsApp", icon: Send, action: () => setPage("ops-whatsapp") },
          ].map(({ label, icon: Icon, action }) => (
            <button key={label} onClick={action} className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50">
              <Icon size={14} />{label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {[
          { label: "Team Revenue", value: fmtNPR(teamRevenue, true), sub: "+8.2% vs last month", color: "#000080", alert: false },
          { label: "Team Collection", value: fmtNPR(teamCollection, true), sub: `${pct(teamCollection, teamCollectionTarget)}% of target`, color: "#059669", alert: false },
          { label: "Outstanding Receivable", value: fmtNPR(outstanding, true), sub: "Across all clients", color: "#DC2626", alert: true },
          { label: "90+ Day Aging", value: fmtNPR(aging90, true), sub: "Critical Risk", color: "#DC2626", alert: true },
          { label: "New Clients", value: String(newClients), sub: "This month", color: "#2563EB", alert: false },
          { label: "Active Salespersons", value: `${activeReps} / ${SALESPEOPLE.length}`, sub: "On field today", color: "#7C3AED", alert: false },
        ].map((k) => (
          <div key={k.label} className={cn("bg-white border rounded-xl p-4 shadow-sm", k.alert ? "border-red-200" : "border-slate-200")}>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{k.label}</div>
            <div className="text-xl font-extrabold mt-1" style={{ color: k.color }}>{k.value}</div>
            <div className="text-[10px] text-slate-400 mt-1">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Salesperson Leaderboard</h3>
          <button onClick={() => setPage("lab-team")} className="text-xs font-semibold text-[#000080]">Manage Team →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-[10px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Rank</th>
                <th className="px-4 py-3 text-left">Salesperson</th>
                <th className="px-4 py-3 text-right">Revenue</th>
                <th className="px-4 py-3 text-right">Collection</th>
                <th className="px-4 py-3 text-center">Target %</th>
                <th className="px-4 py-3 text-right">Outstanding</th>
                <th className="px-4 py-3 text-center">Risk</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedTeam.map((sp, i) => {
                const tier = perfTier(sp);
                return (
                  <tr key={sp.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-bold text-slate-500">#{i + 1}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#000080] text-white text-xs font-bold flex items-center justify-center">{sp.avatar}</div>
                        <div><div className="font-semibold">{sp.name}</div><div className="text-[10px] text-slate-400">{sp.territory}</div></div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">{fmtNPR(sp.monthlyRevenue, true)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-emerald-700">{fmtNPR(sp.monthlyCollection, true)}</td>
                    <td className="px-4 py-3 text-center"><span className={cn("font-bold", sp.collectionAchievementPct >= 95 ? "text-emerald-600" : sp.collectionAchievementPct >= 80 ? "text-amber-600" : "text-red-600")}>{sp.collectionAchievementPct}%</span></td>
                    <td className="px-4 py-3 text-right text-red-600 font-semibold">{fmtNPR(sp.outstandingBalance, true)}</td>
                    <td className="px-4 py-3 text-center font-bold text-sm">{sp.riskScore}</td>
                    <td className="px-4 py-3 text-center"><span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border", tier.color)}>{tier.label}</span></td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => setPage("lab-team")} className="text-[10px] font-bold text-[#000080] hover:underline">View</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Aging Heatmap */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Aging Heatmap by Salesperson</h3>
          <p className="text-xs text-slate-500 mt-0.5">Who owns dangerous receivables</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-[10px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Salesperson</th>
                <th className="px-4 py-3 text-right">Current</th>
                <th className="px-4 py-3 text-right">30 Days</th>
                <th className="px-4 py-3 text-right">60 Days</th>
                <th className="px-4 py-3 text-right">90+ Days</th>
                <th className="px-4 py-3 text-right">Total</th>
                <th className="px-4 py-3 text-left">Distribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {spAging.sort((a, b) => b.d90 - a.d90).map((row) => (
                <tr key={row.id} className={cn("hover:bg-slate-50", row.d90 > 200000 && "bg-red-50/30")}>
                  <td className="px-4 py-3 font-semibold">{row.name}</td>
                  <td className="px-4 py-3 text-right text-emerald-700">{fmtNPR(row.current, true)}</td>
                  <td className="px-4 py-3 text-right text-yellow-700">{fmtNPR(row.d30, true)}</td>
                  <td className="px-4 py-3 text-right text-orange-700">{fmtNPR(row.d60, true)}</td>
                  <td className="px-4 py-3 text-right font-bold text-red-700">{fmtNPR(row.d90, true)}</td>
                  <td className="px-4 py-3 text-right font-bold">{fmtNPR(row.total, true)}</td>
                  <td className="px-4 py-3"><AgingWidget current={row.current} days30={row.d30} days60={row.d60} days90={row.d90} compact /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Client Risk Center */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Client Risk Center</h3>
            <p className="text-xs text-slate-500">Top overdue clients requiring action</p>
          </div>
          <div className="divide-y divide-slate-100">
            {riskClients.map((c) => (
              <div key={c.id} className="px-5 py-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="font-semibold text-sm">{c.name}</div>
                    <div className="text-xs text-slate-500">{c.assignedSalesperson} · Last follow-up: {c.lastFollowupDate}</div>
                  </div>
                  <RiskBadge level={c.riskLevel} />
                </div>
                <div className="flex items-center justify-between text-sm mb-3">
                  <span className="font-bold text-red-600">{fmtNPR(c.outstanding, true)}</span>
                  <span className="text-xs text-slate-500">{c.daysOverdue} days overdue</span>
                </div>
                <div className="flex gap-1.5">
                  {[
                    { icon: Phone, label: "Call" },
                    { icon: MessageCircle, label: "WhatsApp" },
                    { icon: ClipboardList, label: "Task" },
                    { icon: AlertTriangle, label: "Escalate" },
                  ].map(({ icon: Icon, label }) => (
                    <button key={label} className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100">
                      <Icon size={11} />{label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Target Center */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Target Center</h3>
          <TargetProgressBar label="Monthly Sales Target" current={teamRevenue} target={teamSalesTarget} pct={pct(teamRevenue, teamSalesTarget)} formatValue={(n) => fmtNPR(n, true)} />
          <TargetProgressBar label="Monthly Collection Target" current={teamCollection} target={teamCollectionTarget} pct={pct(teamCollection, teamCollectionTarget)} formatValue={(n) => fmtNPR(n, true)} />
          <TargetProgressBar label="Quarterly Target (Q2)" current={teamRevenue * 3} target={teamSalesTarget * 3} pct={pct(teamRevenue * 3, teamSalesTarget * 3)} formatValue={(n) => fmtNPR(n, true)} />
          <TargetProgressBar label="YTD Achievement" current={BIZ.ytdRevenue} target={BIZ.revenueTarget * 6} pct={pct(BIZ.ytdRevenue, BIZ.revenueTarget * 6)} formatValue={(n) => fmtNPR(n, true)} />
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="text-xs font-bold text-blue-800 uppercase">Forecast Achievement</div>
            <div className="text-2xl font-extrabold text-blue-900 mt-1">{pct(teamRevenue * 1.04, teamSalesTarget)}%</div>
            <div className="text-xs text-blue-700 mt-1">Projected month-end based on current run rate</div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Assign Territory", icon: MapPin, page: "lab-team" as const },
              { label: "Approve Clients", icon: CheckCircle, page: "lab-clients" as const },
              { label: "Escalate Collections", icon: AlertTriangle, page: "lab-aging" as const },
              { label: "Export Reports", icon: Download, page: "lab-reports" as const },
            ].map(({ label, icon: Icon, page }) => (
              <button key={label} onClick={() => setPage(page)} className="flex items-center gap-2 p-3 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50">
                <Icon size={14} className="text-[#000080]" />{label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

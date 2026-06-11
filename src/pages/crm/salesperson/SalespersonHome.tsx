import React from "react";
import { MapPin, Wallet, TrendingUp, Target, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useAppStore } from "../../../store/useAppStore";
import { SALESPEOPLE } from "../../../data/mockData";
import { fmtNPR, cn } from "../../../lib/utils";
import TaskCard from "../../../components/crm/TaskCard";
import ClientCard from "../../../components/crm/ClientCard";
import { LAB_CLIENTS } from "../../../data/mockData";

export default function SalespersonHome() {
  const { currentUser, dailyTasks, completeDailyTask, setSelectedClient, setCrmView } = useAppStore();
  const spId = currentUser.salespersonId ?? "sp1";
  const sp = SALESPEOPLE.find((s) => s.id === spId)!;
  const myTasks = dailyTasks.filter((t) => t.salespersonId === spId && !t.completed);
  const priorityClients = LAB_CLIENTS
    .filter((c) => c.assignedSalespersonId === spId)
    .sort((a, b) => b.outstanding - a.outstanding)
    .slice(0, 5);

  const kpis = [
    { label: "Today's Visits",      value: String(sp.todayVisits ?? 0),          icon: MapPin,        color: "#2563EB" },
    { label: "Today's Collections", value: `${sp.todayCollections ?? 0}`,         icon: Wallet,        color: "#059669" },
    { label: "Monthly Sales",       value: fmtNPR(sp.monthlyRevenue, true),       icon: TrendingUp,    color: "#000080" },
    { label: "Monthly Collection",  value: fmtNPR(sp.monthlyCollection, true),    icon: Wallet,        color: "#059669" },
    { label: "Outstanding",         value: fmtNPR(sp.outstandingBalance, true),   icon: AlertTriangle, color: "#DC2626" },
    { label: "Target Achievement",  value: `${sp.collectionAchievementPct}%`,     icon: Target,        color: sp.collectionAchievementPct >= 85 ? "#059669" : "#D97706" },
  ];

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Good morning, {sp.name.split(" ")[0]} 👋</h1>
        <p className="text-sm text-slate-500 mt-1">{sp.territory} · {myTasks.length} tasks pending today</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5 mb-2">
                <Icon size={14} style={{ color: k.color }} />
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">{k.label}</div>
              </div>
              <div className="text-xl font-extrabold" style={{ color: k.color }}>{k.value}</div>
            </div>
          );
        })}
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Tasks – wider */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Today's Tasks</h2>
              <p className="text-xs text-slate-400 mt-0.5">Priority work for today</p>
            </div>
            <span className="text-xs font-bold text-[#000080] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
              {myTasks.length} pending
            </span>
          </div>
          <div className="p-4 space-y-2">
            {myTasks.length === 0 ? (
              <div className="flex flex-col items-center py-10 text-slate-400">
                <CheckCircle2 size={36} className="text-emerald-400 mb-2" />
                <div className="font-semibold text-sm">All done for today!</div>
              </div>
            ) : myTasks.map((t) => (
              <TaskCard
                key={t.id}
                task={t}
                onComplete={completeDailyTask}
                onClick={() => t.clientId && setSelectedClient(t.clientId)}
              />
            ))}
          </div>
        </div>

        {/* Priority Clients – narrower */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Needs Attention</h2>
              <p className="text-xs text-slate-400 mt-0.5">Highest outstanding clients</p>
            </div>
            <button
              onClick={() => setCrmView("clients")}
              className="text-xs font-semibold text-[#000080] hover:underline"
            >
              View all →
            </button>
          </div>
          <div className="p-4 space-y-2">
            {priorityClients.map((c) => (
              <ClientCard
                key={c.id}
                client={c}
                compact
                onClick={() => setSelectedClient(c.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

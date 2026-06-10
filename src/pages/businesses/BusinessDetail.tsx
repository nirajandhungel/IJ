import React, { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { ArrowLeft, TrendingUp, TrendingDown, Users, Target } from "lucide-react";
import { BUSINESSES, MONTHLY_DATA, EMPLOYEES, TASKS, ATTENDANCE, SALES_ENTRIES } from "../../data/mockData";
import { useAppStore } from "../../store/useAppStore";
import { fmtNPR, pct, cn, statusColor, priorityColor } from "../../lib/utils";

const TABS = ["Overview", "Sales", "Staff", "Tasks", "Attendance"] as const;
type Tab = (typeof TABS)[number];

const TOOLTIP_STYLE = {
  contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, fontSize: 12 },
};

export default function BusinessDetail() {
  const { selectedBusinessId, setPage, currentRole } = useAppStore();
  const [tab, setTab] = useState<Tab>("Overview");

  const biz = BUSINESSES.find((b) => b.id === selectedBusinessId) ?? BUSINESSES[0];
  const monthly = MONTHLY_DATA[biz.id] ?? [];
  const staff = EMPLOYEES.filter((e) => e.businessId === biz.id);
  const tasks = TASKS.filter((t) => t.businessId === biz.id);
  const attendance = ATTENDANCE.filter((a) => a.businessId === biz.id);
  const sales = SALES_ENTRIES.filter((s) => s.businessId === biz.id);

  const targetPct = pct(biz.revenue, biz.target);
  const margin = pct(biz.profit, biz.revenue);

  return (
    <div className="p-6 space-y-5 animate-fade-in">
      {/* Back + header */}
      <div className="flex items-start gap-4">
        {(currentRole === "owner" || currentRole === "gm") && (
          <button
            onClick={() => setPage("businesses")}
            className="mt-1 w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted hover:bg-slate-50 transition-colors flex-shrink-0"
          >
            <ArrowLeft size={14} />
          </button>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: `${biz.color}15` }}>
              {biz.icon}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{biz.name}</h2>
              <div className="text-sm text-muted">{biz.type} · {biz.city} · Est. {biz.established}</div>
            </div>
          </div>
        </div>
        <span className={cn("flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full", biz.growth >= 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600")}>
          {biz.growth >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {biz.growth > 0 ? "+" : ""}{biz.growth}% growth
        </span>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Revenue", value: fmtNPR(biz.revenue, true), color: "#2563EB" },
          { label: "Expenses", value: fmtNPR(biz.expenses, true), color: "#EF4444" },
          { label: "Profit", value: fmtNPR(biz.profit, true), color: "#22C55E" },
          { label: "Staff", value: `${biz.staff}`, color: "#7C3AED" },
        ].map((m) => (
          <div key={m.label} className="card p-4">
            <div className="stat-label mb-1">{m.label}</div>
            <div className="text-xl font-bold" style={{ color: m.color }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Target bar */}
      <div className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Target size={14} className="text-blue-500" />
            Monthly Target Progress
          </div>
          <span className={cn("text-sm font-bold", targetPct >= 100 ? "text-emerald-600" : "text-blue-600")}>
            {targetPct}% of {fmtNPR(biz.target, true)}
          </span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${Math.min(targetPct, 100)}%`, backgroundColor: targetPct >= 100 ? "#22C55E" : biz.color }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted mt-1.5">
          <span>Achieved: {fmtNPR(biz.revenue, true)}</span>
          <span>{targetPct >= 100 ? "✅ Target Met" : `Remaining: ${fmtNPR(biz.target - biz.revenue, true)}`}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors",
              tab === t ? "border-blue-600 text-blue-600" : "border-transparent text-muted hover:text-slate-700"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "Overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="card p-5">
            <div className="section-title mb-4">Revenue & Profit Trend</div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={monthly}>
                <defs>
                  <linearGradient id={`g1-${biz.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={biz.color} stopOpacity={0.12} />
                    <stop offset="95%" stopColor={biz.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={38} />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [fmtNPR(v, true)]} />
                <Area type="monotone" dataKey="revenue" stroke={biz.color} strokeWidth={2} fill={`url(#g1-${biz.id})`} name="Revenue" dot={false} />
                <Area type="monotone" dataKey="profit" stroke="#22C55E" strokeWidth={2} fill="none" name="Profit" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-5">
            <div className="section-title mb-4">Monthly Expense Breakdown</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={38} />
                <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [fmtNPR(v, true)]} />
                <Bar dataKey="expenses" fill="#FEE2E2" radius={[4, 4, 0, 0]} name="Expenses" />
                <Bar dataKey="profit" fill="#D1FAE5" radius={[4, 4, 0, 0]} name="Profit" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-5">
            <div className="section-title mb-3">Business Details</div>
            <div className="space-y-2.5">
              {[
                ["Manager", biz.managerName],
                ["Established", biz.established.toString()],
                ["City", biz.city],
                ["Industry", biz.type],
                ["Profit Margin", `${margin}%`],
                ["Staff Count", biz.staff.toString()],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-muted">{k}</span>
                  <span className="font-medium text-slate-800">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "Sales" && (
        <div className="space-y-4">
          {sales.length === 0 ? (
            <div className="card p-8 text-center text-muted text-sm">No sales entries for this business yet.</div>
          ) : sales.map((s) => (
            <div key={s.id} className="card p-4 flex items-center gap-4">
              <div className="flex-1">
                <div className="font-medium text-slate-800 text-sm">{s.product}</div>
                <div className="text-xs text-muted mt-0.5">{s.date} · {s.staffName} · Qty: {s.quantity}</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-slate-800">{fmtNPR(s.revenue, true)}</div>
                <div className={cn("text-xs font-medium mt-0.5",
                  s.status === "approved" ? "text-emerald-600" : s.status === "pending" ? "text-amber-600" : "text-red-500"
                )}>
                  {s.status.charAt(0).toUpperCase() + s.status.slice(1)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Staff" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {staff.map((e) => (
            <div key={e.id} className="card p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center flex-shrink-0">
                {e.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-800 text-sm truncate">{e.name}</div>
                <div className="text-xs text-muted">{e.role}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold text-blue-600">{e.performanceScore}%</div>
                <div className="text-[10px] text-muted">Performance</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Tasks" && (
        <div className="space-y-3">
          {tasks.map((t) => (
            <div key={t.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="font-medium text-slate-800 text-sm">{t.title}</div>
                  <div className="text-xs text-muted mt-0.5">{t.description}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-muted">Due: {t.dueDate}</span>
                    <span className="text-xs text-muted">· {t.assigneeName}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full", priorityColor(t.priority))}>
                    {t.priority}
                  </span>
                  <span className="text-[10px] text-muted capitalize">{t.status.replace("inprogress", "In Progress")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Attendance" && (
        <div className="space-y-3">
          {attendance.map((a) => (
            <div key={a.id} className="card p-4 flex items-center gap-4">
              <div className={cn("w-2.5 h-2.5 rounded-full flex-shrink-0", statusColor(a.status))} />
              <div className="flex-1">
                <div className="font-medium text-slate-800 text-sm">{a.employeeName}</div>
                <div className="text-xs text-muted">{a.date}</div>
              </div>
              <div className="text-right text-xs text-muted">
                {a.checkIn ? `${a.checkIn} → ${a.checkOut}` : "Not checked in"}
              </div>
              <span className={cn("text-xs font-medium capitalize px-2 py-0.5 rounded-full",
                a.status === "present" ? "bg-emerald-50 text-emerald-700" :
                a.status === "absent" ? "bg-red-50 text-red-600" :
                "bg-amber-50 text-amber-700"
              )}>
                {a.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import React, { useState } from "react";
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from "recharts";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Trophy, Target, Settings2, X, Save } from "lucide-react";
import { EMPLOYEES } from "../../data/mockData";
import { useAppStore } from "../../store/useAppStore";
import { fmtNPR, pct, cn } from "../../lib/utils";

const TOOLTIP_STYLE = {
  contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, fontSize: 12 },
};

export default function KPI() {
  const { businesses, currentRole, updateBusinessData } = useAppStore();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<Record<string, { target: number; revenue: number }>>({});

  const leaderboard = [...businesses].sort((a, b) => pct(b.revenue, b.target) - pct(a.revenue, a.target));
  const empLeaderboard = [...EMPLOYEES].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 8);

  const perfData = businesses.map((b) => ({
    name: b.name.split(" ")[0],
    achieved: pct(b.revenue, b.target),
    fill: b.color,
  }));

  const isLeader = currentRole === "owner" || currentRole === "gm";

  const handleEditOpen = () => {
    const fd: Record<string, { target: number; revenue: number }> = {};
    businesses.forEach((b) => {
      fd[b.id] = { target: b.target, revenue: b.revenue };
    });
    setFormData(fd);
    setEditing(true);
  };

  const handleSave = () => {
    Object.entries(formData).forEach(([id, data]) => {
      updateBusinessData(id, data);
    });
    setEditing(false);
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">KPI & Target Centre</h2>
          <p className="text-sm text-muted mt-0.5">Monthly performance tracking across all business units</p>
        </div>
        {isLeader && (
          <button 
            onClick={handleEditOpen}
            className="btn-primary flex items-center gap-2 px-4 py-2"
          >
            <Settings2 size={16} />
            Set Targets & Revenue
          </button>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Update Monthly Targets & Revenue</h3>
              <button onClick={() => setEditing(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              {businesses.map((b) => (
                <div key={b.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  <div className="flex items-center gap-2 md:col-span-1">
                    <span className="text-xl">{b.icon}</span>
                    <span className="font-semibold text-slate-800 text-sm">{b.name}</span>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Target (NPR)</label>
                    <input 
                      type="number" 
                      className="input w-full" 
                      value={formData[b.id]?.target || 0} 
                      onChange={(e) => setFormData({ ...formData, [b.id]: { ...formData[b.id], target: Number(e.target.value) } })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Achieved Revenue (NPR)</label>
                    <input 
                      type="number" 
                      className="input w-full" 
                      value={formData[b.id]?.revenue || 0} 
                      onChange={(e) => setFormData({ ...formData, [b.id]: { ...formData[b.id], revenue: Number(e.target.value) } })}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setEditing(false)} className="btn-ghost px-5">Cancel</button>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2 px-6">
                <Save size={16} /> Save Updates
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Target progress cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {businesses.map((b) => {
          const achieved = pct(b.revenue, b.target);
          const remaining = Math.max(0, b.target - b.revenue);
          return (
            <div key={b.id} className="card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-xl">{b.icon}</div>
                <div>
                  <div className="font-semibold text-slate-800 text-sm">{b.name}</div>
                  <div className="text-xs text-muted">{b.managerName}</div>
                </div>
                <span className={cn(
                  "ml-auto text-sm font-bold",
                  achieved >= 100 ? "text-emerald-600" : achieved >= 80 ? "text-blue-600" : "text-amber-600"
                )}>{achieved}%</span>
              </div>

              {/* Progress ring */}
              <div className="relative h-28">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="100%" innerRadius="60%" outerRadius="100%" startAngle={180} endAngle={0}
                    data={[{ value: Math.min(achieved, 100), fill: achieved >= 100 ? "#22C55E" : b.color }]}>
                    <RadialBar dataKey="value" cornerRadius={6} background={{ fill: "#F1F5F9" }} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
                  <div className={cn("text-lg font-bold", achieved >= 100 ? "text-emerald-600" : "text-slate-800")}>{achieved}%</div>
                </div>
              </div>

              <div className="space-y-1.5 mt-3">
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Target</span>
                  <span className="font-medium text-slate-700">{fmtNPR(b.target, true)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Achieved</span>
                  <span className="font-medium text-emerald-600">{fmtNPR(b.revenue, true)}</span>
                </div>
                {remaining > 0 && (
                  <div className="flex justify-between text-xs">
                    <span className="text-muted">Remaining</span>
                    <span className="font-medium text-amber-600">{fmtNPR(remaining, true)}</span>
                  </div>
                )}
                {achieved >= 100 && (
                  <div className="text-xs text-emerald-600 font-semibold text-center mt-1">✅ Target Achieved!</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Business leaderboard + bar chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={16} className="text-amber-500" />
            <div className="section-title">Business Leaderboard</div>
          </div>
          <div className="space-y-3">
            {leaderboard.map((b, i) => {
              const achieved = pct(b.revenue, b.target);
              return (
                <div key={b.id} className="flex items-center gap-3">
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",
                    i === 0 ? "bg-amber-100 text-amber-700" : i === 1 ? "bg-slate-100 text-slate-600" : i === 2 ? "bg-orange-100 text-orange-700" : "bg-slate-50 text-muted"
                  )}>
                    {i + 1}
                  </div>
                  <span className="text-sm flex-shrink-0">{b.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-800 truncate">{b.name}</div>
                    <div className="h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${Math.min(achieved, 100)}%`, backgroundColor: b.color }} />
                    </div>
                  </div>
                  <span className={cn("text-xs font-bold flex-shrink-0", achieved >= 100 ? "text-emerald-600" : "text-slate-700")}>
                    {achieved}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-5">
          <div className="section-title mb-4">Target Achievement — June</div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={perfData} layout="vertical" margin={{ left: 0, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" domain={[0, 120]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} width={64} />
              <Tooltip {...TOOLTIP_STYLE} formatter={(v) => [`${v}%`, "Achieved"]} />
              <Bar dataKey="achieved" radius={[0, 4, 4, 0]} fill="#DBEAFE">
                {perfData.map((d, i) => (
                  <rect key={i} fill={d.achieved >= 100 ? "#22C55E" : d.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Employee performance leaderboard */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Trophy size={16} className="text-violet-500" />
          <div className="section-title">Top Performing Employees</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {empLeaderboard.map((e, i) => (
            <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",
                i === 0 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-muted"
              )}>
                {i + 1}
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                {e.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-800 truncate">{e.name}</div>
                <div className="text-xs text-muted truncate">{e.businessName.split(" ")[0]}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold text-blue-600">{e.performanceScore}%</div>
                <div className="text-[10px] text-muted">Attendance: {e.attendanceRate}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

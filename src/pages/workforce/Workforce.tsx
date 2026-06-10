import React, { useState } from "react";
import { Search, TrendingUp } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { EMPLOYEES, BUSINESSES } from "../../data/mockData";
import { cn, statusColor } from "../../lib/utils";

const TOOLTIP_STYLE = {
  contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, fontSize: 12 },
};

export default function Workforce() {
  const [search, setSearch] = useState("");
  const [filterBiz, setFilterBiz] = useState("all");

  const filtered = EMPLOYEES.filter((e) => {
    const matchName = e.name.toLowerCase().includes(search.toLowerCase()) || e.role.toLowerCase().includes(search.toLowerCase());
    const matchBiz = filterBiz === "all" || e.businessId === filterBiz;
    return matchName && matchBiz;
  });

  const topPerformers = [...EMPLOYEES].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 6);

  const perfChartData = topPerformers.map((e) => ({
    name: e.name.split(" ")[0],
    score: e.performanceScore,
    attendance: e.attendanceRate,
  }));

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Workforce Management</h2>
          <p className="text-sm text-muted mt-0.5">{EMPLOYEES.length} employees across 6 businesses</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search staff…" className="input pl-9 w-48 text-sm" />
          </div>
          <select value={filterBiz} onChange={(e) => setFilterBiz(e.target.value)} className="input w-44 text-sm">
            <option value="all">All Businesses</option>
            {BUSINESSES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
      </div>

      {/* Top performers chart */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={16} className="text-blue-600" />
          <div className="section-title">Top Performers</div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={perfChartData} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={30} />
            <Tooltip {...TOOLTIP_STYLE} />
            <Bar dataKey="score" name="Performance" fill="#DBEAFE" radius={[4, 4, 0, 0]}>
              {perfChartData.map((_, i) => (
                <rect key={i} fill={`hsl(${220 + i * 8}, 80%, ${60 - i * 3}%)`} />
              ))}
            </Bar>
            <Bar dataKey="attendance" name="Attendance %" fill="#D1FAE5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Employee table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <div className="section-title">Employee Directory</div>
          <div className="text-xs text-muted mt-0.5">{filtered.length} records shown</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {["Employee", "Business", "Role", "Department", "Performance", "Attendance", "Status"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-[10px] font-semibold text-muted uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id} className="border-b border-border last:border-0 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center flex-shrink-0">
                        {e.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-800">{e.name}</div>
                        <div className="text-xs text-muted">{e.joinDate}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-muted">{e.businessName.split(" ")[0]}</td>
                  <td className="px-5 py-3 text-sm text-slate-700">{e.role}</td>
                  <td className="px-5 py-3 text-sm text-muted">{e.department}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${e.performanceScore}%`,
                            backgroundColor: e.performanceScore >= 85 ? "#22C55E" : e.performanceScore >= 70 ? "#2563EB" : "#F59E0B",
                          }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-700">{e.performanceScore}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-700">{e.attendanceRate}%</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className={cn("w-1.5 h-1.5 rounded-full", statusColor(e.status))} />
                      <span className="text-xs text-muted capitalize">{e.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

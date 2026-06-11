import React from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { MonthlyData } from "../../types";
import { fmtNPR } from "../../lib/utils";

const TOOLTIP_STYLE = {
  contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.08)", fontSize: 12 },
  labelStyle: { fontWeight: 600, color: "#0F172A", marginBottom: 4 },
};

interface RevenueChartProps {
  data: MonthlyData[];
  type?: "area" | "bar";
  showCollections?: boolean;
  showEbitda?: boolean;
  height?: number;
  title?: string;
  subtitle?: string;
}

export default function RevenueChart({ data, type = "area", showCollections, showEbitda, height = 220, title, subtitle }: RevenueChartProps) {
  return (
    <div>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <div className="text-sm font-bold text-slate-800 uppercase tracking-wider">{title}</div>}
          {subtitle && <div className="text-xs text-slate-500 mt-0.5">{subtitle}</div>}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        {type === "bar" ? (
          <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} width={40} />
            <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [fmtNPR(v, true)]} />
            <Legend />
            <Bar dataKey="revenue" fill="#000080" name="Revenue" radius={[4, 4, 0, 0]} />
            {showEbitda && <Bar dataKey="ebitda" fill="#10B981" name="EBITDA" radius={[4, 4, 0, 0]} />}
            {showCollections && <Bar dataKey="collections" fill="#D97706" name="Collections" radius={[4, 4, 0, 0]} />}
          </BarChart>
        ) : (
          <AreaChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#000080" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#000080" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} width={40} />
            <Tooltip {...TOOLTIP_STYLE} formatter={(v: number) => [fmtNPR(v, true)]} />
            <Area type="monotone" dataKey="revenue" stroke="#000080" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue" />
            <Area type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2.5} fill="url(#profGrad)" name="Profit" />
            {showCollections && <Area type="monotone" dataKey="collections" stroke="#D97706" strokeWidth={2} fill="none" name="Collections" />}
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

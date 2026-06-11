import React from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { fmtNPR } from "../../lib/utils";

interface PerformanceChartProps {
  data: { label: string; sales: number; collection: number }[];
  height?: number;
}

const TOOLTIP = { contentStyle: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 8, fontSize: 11 } };

export default function PerformanceChart({ data, height = 160 }: PerformanceChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
        <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
        <Tooltip {...TOOLTIP} formatter={(v: number) => [fmtNPR(v, true)]} />
        <Bar dataKey="sales" fill="#000080" name="Sales" radius={[3, 3, 0, 0]} />
        <Bar dataKey="collection" fill="#10B981" name="Collection" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

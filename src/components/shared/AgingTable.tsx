import React from "react";
import type { AgingRow } from "../../types";
import { fmtNPR, riskColor, cn } from "../../lib/utils";
import { AlertTriangle } from "lucide-react";

interface AgingTableProps {
  data: AgingRow[];
  showAlert?: boolean;
  alertThreshold?: number;
}

function cellClass(bucket: string, value: number): string {
  if (!value) return "text-slate-400";
  const map: Record<string, string> = {
    current: "text-emerald-700 font-semibold",
    "1-30": "text-yellow-700 font-semibold",
    "31-60": "text-orange-700 font-semibold",
    "61-90": "text-red-600 font-semibold",
    "90+": "text-red-900 font-bold",
  };
  return map[bucket] ?? "";
}

export default function AgingTable({ data, showAlert = true, alertThreshold = 20 }: AgingTableProps) {
  const totalReceivables = data.reduce((a, r) => a + r.total, 0);
  const total90plus = data.reduce((a, r) => a + r.days90plus, 0);
  const pct90 = totalReceivables > 0 ? Math.round((total90plus / totalReceivables) * 100) : 0;
  const alertTriggered = pct90 > alertThreshold;

  return (
    <div>
      {showAlert && alertTriggered && (
        <div className="flex items-center gap-2 mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-800">
          <AlertTriangle size={16} className="flex-shrink-0" />
          <span><strong>Critical Alert:</strong> 90+ day receivables are {pct90}% of total ({fmtNPR(total90plus, true)}) — exceeds {alertThreshold}% threshold.</span>
        </div>
      )}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Client</th>
              <th className="px-4 py-3 text-left">Salesperson</th>
              <th className="px-4 py-3 text-right">Current</th>
              <th className="px-4 py-3 text-right">1-30</th>
              <th className="px-4 py-3 text-right">31-60</th>
              <th className="px-4 py-3 text-right">61-90</th>
              <th className="px-4 py-3 text-right">90+</th>
              <th className="px-4 py-3 text-right">Outstanding</th>
              <th className="px-4 py-3 text-center">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row) => (
              <tr key={row.clientId} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">{row.clientName}</td>
                <td className="px-4 py-3 text-slate-600">{row.salesperson}</td>
                <td className={cn("px-4 py-3 text-right", cellClass("current", row.current))}>{row.current ? fmtNPR(row.current, true) : "—"}</td>
                <td className={cn("px-4 py-3 text-right", cellClass("1-30", row.days1_30))}>{row.days1_30 ? fmtNPR(row.days1_30, true) : "—"}</td>
                <td className={cn("px-4 py-3 text-right", cellClass("31-60", row.days31_60))}>{row.days31_60 ? fmtNPR(row.days31_60, true) : "—"}</td>
                <td className={cn("px-4 py-3 text-right", cellClass("61-90", row.days61_90))}>{row.days61_90 ? fmtNPR(row.days61_90, true) : "—"}</td>
                <td className={cn("px-4 py-3 text-right", cellClass("90+", row.days90plus))}>{row.days90plus ? fmtNPR(row.days90plus, true) : "—"}</td>
                <td className="px-4 py-3 text-right font-bold text-slate-900">{fmtNPR(row.total, true)}</td>
                <td className="px-4 py-3 text-center">
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase", riskColor(row.riskLevel))}>{row.riskLevel}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

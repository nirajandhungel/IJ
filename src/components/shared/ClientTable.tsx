import React from "react";
import type { LabClient } from "../../types";
import { fmtNPR, riskColor, cn } from "../../lib/utils";

interface ClientTableProps {
  clients: LabClient[];
  onSelect?: (client: LabClient) => void;
}

export default function ClientTable({ clients, onSelect }: ClientTableProps) {
  return (
    <div className="overflow-x-auto border border-slate-200 rounded-xl">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-xs">
          <tr>
            <th className="px-4 py-3 text-left">Client</th>
            <th className="px-4 py-3 text-left">Type</th>
            <th className="px-4 py-3 text-left">Salesperson</th>
            <th className="px-4 py-3 text-right">Revenue</th>
            <th className="px-4 py-3 text-right">Collected</th>
            <th className="px-4 py-3 text-right">Outstanding</th>
            <th className="px-4 py-3 text-center">Risk</th>
            <th className="px-4 py-3 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {clients.map((c) => (
            <tr key={c.id} className={cn("hover:bg-slate-50", onSelect && "cursor-pointer")} onClick={() => onSelect?.(c)}>
              <td className="px-4 py-3">
                <div className="font-medium text-slate-900">{c.name}</div>
                <div className="text-xs text-slate-500">{c.contactPerson} · {c.city}</div>
              </td>
              <td className="px-4 py-3 text-slate-600 capitalize">{c.type}</td>
              <td className="px-4 py-3 text-slate-600">{c.assignedSalesperson}</td>
              <td className="px-4 py-3 text-right font-medium">{fmtNPR(c.totalRevenue, true)}</td>
              <td className="px-4 py-3 text-right text-emerald-700">{fmtNPR(c.totalCollected, true)}</td>
              <td className="px-4 py-3 text-right font-bold text-red-600">{fmtNPR(c.outstanding, true)}</td>
              <td className="px-4 py-3 text-center">
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase", riskColor(c.riskLevel))}>{c.riskLevel}</span>
              </td>
              <td className="px-4 py-3 text-center">
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", c.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600")}>{c.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

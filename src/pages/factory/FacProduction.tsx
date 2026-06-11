import React, { useState } from "react";
import { PRODUCTION_RECORDS, getProductionByProduct, getMonthlyProduction } from "../../data/factoryMockData";
import { fmtNPR, cn } from "../../lib/utils";
import type { QualityGrade } from "../../types";

const GRADE_STYLE: Record<QualityGrade, string> = {
  A: "text-emerald-700 bg-emerald-50 border-emerald-200",
  B: "text-amber-700 bg-amber-50 border-amber-200",
  C: "text-red-700 bg-red-50 border-red-200",
};

const SHIFT_STYLE: Record<string, string> = {
  morning: "text-blue-700 bg-blue-50",
  afternoon: "text-amber-700 bg-amber-50",
  night: "text-slate-600 bg-slate-100",
};

export default function FacProduction() {
  const [productFilter, setProductFilter] = useState("all");
  const [gradeFilter, setGradeFilter] = useState<QualityGrade | "all">("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const products = Array.from(new Set(PRODUCTION_RECORDS.map(r => r.productName)));
  const monthly = getMonthlyProduction();
  const byProduct = getProductionByProduct();
  const maxMonth = Math.max(...monthly.map(m => m.produced));

  const filtered = PRODUCTION_RECORDS
    .filter(r => productFilter === "all" || r.productName === productFilter)
    .filter(r => gradeFilter === "all" || r.qualityGrade === gradeFilter)
    .sort((a, b) => b.date.localeCompare(a.date));

  const totalQty = filtered.reduce((s, r) => s + r.quantityProduced, 0);
  const totalCost = filtered.reduce((s, r) => s + r.productionCost, 0);
  const avgUtil = filtered.length > 0 ? Math.round(filtered.reduce((s, r) => s + r.machineUtilization, 0) / filtered.length) : 0;

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Production</h2>
        <p className="text-sm text-slate-500">Manufacturing output records, quality grades and machine utilization</p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Produced (filtered)", value: `${totalQty} MT` },
          { label: "Total Production Cost", value: fmtNPR(totalCost, true) },
          { label: "Avg Machine Utilization", value: `${avgUtil}%` },
          { label: "Batches", value: filtered.length.toString() },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-xl border border-slate-200 px-4 py-3">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{k.label}</div>
            <div className="text-2xl font-extrabold text-[#000080]">{k.value}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Monthly production bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">
            Monthly Production Output (MT)
          </div>
          <div className="flex items-end gap-2 h-24">
            {monthly.map(m => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] text-slate-400">{m.produced}</span>
                <div className="w-full rounded-t bg-[#000080] opacity-75" style={{ height: `${(m.produced / maxMonth) * 72}px` }} />
                <span className="text-[9px] text-slate-400">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* By product */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
            Production by Product
          </div>
          <div className="space-y-3">
            {byProduct.map(p => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="text-xs text-slate-600 w-36 truncate">{p.name}</span>
                <div className="flex-1 bg-slate-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-[#000080] opacity-70" style={{ width: `${(p.qty / byProduct[0].qty) * 100}%` }} />
                </div>
                <span className="text-xs font-bold text-slate-700 w-16 text-right">{p.qty} MT</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap gap-2 items-center">
        <select value={productFilter} onChange={e => setProductFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#000080]">
          <option value="all">All Products</option>
          {products.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <select value={gradeFilter} onChange={e => setGradeFilter(e.target.value as QualityGrade | "all")}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#000080]">
          <option value="all">All Grades</option>
          <option value="A">Grade A</option>
          <option value="B">Grade B</option>
          <option value="C">Grade C</option>
        </select>
        <span className="text-xs text-slate-400 ml-auto">{filtered.length} batch(es)</span>
      </div>

      {/* Production Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#000080] text-white text-xs uppercase tracking-wide">
                <th className="px-4 py-3 text-left">Batch / Date</th>
                <th className="px-4 py-3 text-left">Product</th>
                <th className="px-4 py-3 text-right">Qty (MT)</th>
                <th className="px-4 py-3 text-right">Cost</th>
                <th className="px-4 py-3 text-center">Grade</th>
                <th className="px-4 py-3 text-center">Shift</th>
                <th className="px-4 py-3 text-center">Util %</th>
                <th className="px-4 py-3 text-left">Operator</th>
                <th className="px-4 py-3 w-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(r => (
                <React.Fragment key={r.id}>
                  <tr onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800 text-xs">{r.batchNumber}</div>
                      <div className="text-xs text-slate-400">{r.date}</div>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-700">{r.productName}</td>
                    <td className="px-4 py-3 text-right font-bold text-[#000080]">{r.quantityProduced}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{fmtNPR(r.productionCost, true)}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded border uppercase", GRADE_STYLE[r.qualityGrade])}>
                        {r.qualityGrade}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded capitalize", SHIFT_STYLE[r.shift])}>
                        {r.shift}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center gap-1.5 justify-center">
                        <div className="w-12 bg-slate-100 rounded-full h-1.5">
                          <div className={cn("h-1.5 rounded-full", r.machineUtilization >= 85 ? "bg-emerald-500" : r.machineUtilization >= 70 ? "bg-amber-400" : "bg-red-400")}
                            style={{ width: `${r.machineUtilization}%` }} />
                        </div>
                        <span className="text-xs text-slate-600 font-semibold">{r.machineUtilization}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{r.operatorName}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs">{expanded === r.id ? "▲" : "▼"}</td>
                  </tr>
                  {expanded === r.id && (
                    <tr className="bg-slate-50">
                      <td colSpan={9} className="px-4 py-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div>
                            <div className="font-semibold text-slate-500 uppercase tracking-wide text-[10px] mb-1">Raw Materials Used</div>
                            <div className="space-y-1">
                              {r.rawMaterialsUsed.map(rm => (
                                <div key={rm.name} className="text-slate-700">{rm.name}: <span className="font-bold">{rm.quantity} {rm.unit}</span></div>
                              ))}
                            </div>
                          </div>
                          {r.notes && (
                            <div>
                              <div className="font-semibold text-slate-500 uppercase tracking-wide text-[10px] mb-1">Notes</div>
                              <p className="text-slate-700">{r.notes}</p>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

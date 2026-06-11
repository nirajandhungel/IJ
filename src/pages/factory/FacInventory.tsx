import React, { useState } from "react";
import { INVENTORY } from "../../data/mockData";
import { fmtNPR, cn } from "../../lib/utils";

const CAT_STYLE: Record<string, string> = {
  raw: "text-blue-700 bg-blue-50 border-blue-200",
  wip: "text-amber-700 bg-amber-50 border-amber-200",
  finished: "text-emerald-700 bg-emerald-50 border-emerald-200",
};

export default function FacInventory() {
  const [catFilter, setCatFilter] = useState("all");

  const filtered = INVENTORY.filter(i => catFilter === "all" || i.category === catFilter);
  const totalValue = filtered.reduce((s, i) => s + i.totalValue, 0);
  const totalClosing = filtered.reduce((s, i) => s + i.closingStock, 0);

  const byCategory = ["raw", "wip", "finished"].map(cat => ({
    cat,
    count: INVENTORY.filter(i => i.category === cat).length,
    value: INVENTORY.filter(i => i.category === cat).reduce((s, i) => s + i.totalValue, 0),
    closing: INVENTORY.filter(i => i.category === cat).reduce((s, i) => s + i.closingStock, 0),
  }));

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Inventory</h2>
        <p className="text-sm text-slate-500">Stock movement: Opening → Purchased → Consumed → Sold → Closing</p>
      </div>

      {/* Category Summary */}
      <div className="grid grid-cols-3 gap-3">
        {byCategory.map(b => (
          <div key={b.cat} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-1 capitalize">{b.cat} Materials</div>
            <div className="text-2xl font-extrabold text-[#000080]">{b.closing} MT</div>
            <div className="text-xs text-slate-400 mt-0.5">Value: {fmtNPR(b.value, true)} · {b.count} item(s)</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap gap-2 items-center">
        <div className="flex border border-slate-200 rounded-lg overflow-hidden bg-white">
          {["all", "raw", "wip", "finished"].map(c => (
            <button key={c} onClick={() => setCatFilter(c)}
              className={cn("px-3 py-1.5 text-xs font-semibold capitalize transition-colors border-r border-slate-200 last:border-0",
                catFilter === c ? "bg-[#000080] text-white" : "text-slate-600 hover:bg-slate-50"
              )}>
              {c === "all" ? "All" : c}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-400 ml-auto">Total value: <span className="font-bold text-slate-700">{fmtNPR(totalValue, true)}</span></span>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#000080] text-white text-xs uppercase">
                <th className="px-4 py-3 text-left">Item</th>
                <th className="px-4 py-3 text-center">Category</th>
                <th className="px-4 py-3 text-center">Unit</th>
                <th className="px-4 py-3 text-right">Opening</th>
                <th className="px-4 py-3 text-right">Purchased</th>
                <th className="px-4 py-3 text-right">Consumed</th>
                <th className="px-4 py-3 text-right">Sold</th>
                <th className="px-4 py-3 text-right">Closing</th>
                <th className="px-4 py-3 text-right">Unit Value</th>
                <th className="px-4 py-3 text-right">Total Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(i => {
                const lowStock = i.category === "raw" && i.closingStock < 100;
                return (
                  <tr key={i.id} className={cn("hover:bg-slate-50", lowStock ? "bg-amber-50/40" : "")}>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{i.name}</div>
                      {lowStock && <div className="text-[10px] text-amber-600 font-semibold">Low stock alert</div>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded border capitalize", CAT_STYLE[i.category])}>
                        {i.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center text-slate-500 text-xs">{i.unit}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{i.openingStock}</td>
                    <td className="px-4 py-3 text-right text-emerald-700">{i.purchased > 0 ? `+${i.purchased}` : "—"}</td>
                    <td className="px-4 py-3 text-right text-orange-600">{i.consumed > 0 ? `-${i.consumed}` : "—"}</td>
                    <td className="px-4 py-3 text-right text-blue-600">{i.sold > 0 ? `-${i.sold}` : "—"}</td>
                    <td className="px-4 py-3 text-right font-bold text-[#000080]">{i.closingStock}</td>
                    <td className="px-4 py-3 text-right text-slate-500">{fmtNPR(i.unitValue, true)}</td>
                    <td className="px-4 py-3 text-right font-bold text-slate-700">{fmtNPR(i.totalValue, true)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-slate-50 border-t-2 border-slate-200">
              <tr>
                <td colSpan={7} className="px-4 py-2 text-xs font-bold text-slate-500 uppercase">Total ({filtered.length} items)</td>
                <td className="px-4 py-2 text-right font-extrabold text-[#000080]">{totalClosing} MT</td>
                <td />
                <td className="px-4 py-2 text-right font-extrabold text-slate-700">{fmtNPR(totalValue, true)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

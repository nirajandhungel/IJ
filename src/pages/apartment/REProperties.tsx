import React, { useState } from "react";
import { Home, Search, Filter, Plus, X, ChevronDown, MapPin, Maximize, Users } from "lucide-react";
import { APARTMENT_UNITS } from "../../data/realEstateMockData";
import { fmtNPR, cn } from "../../lib/utils";
import type { ApartmentUnit, ApartmentStatus } from "../../types";

type SortKey = "name" | "totalValue" | "area" | "visitCount";

const STATUS_COLORS: Record<ApartmentStatus, string> = {
  available: "bg-emerald-100 text-emerald-700 border-emerald-200",
  sold: "bg-blue-100 text-blue-700 border-blue-200",
  reserved: "bg-amber-100 text-amber-700 border-amber-200",
  under_construction: "bg-slate-100 text-slate-600 border-slate-200",
};

const PROGRESS_COLORS = {
  planning: "bg-slate-400",
  under_construction: "bg-amber-400",
  finishing: "bg-blue-500",
  ready: "bg-emerald-500",
};

function InstallmentBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    paid: "bg-emerald-100 text-emerald-700",
    pending: "bg-slate-100 text-slate-500",
    partial: "bg-amber-100 text-amber-700",
    overdue: "bg-red-100 text-red-700",
  };
  return (
    <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded uppercase", colors[status] ?? "bg-slate-100 text-slate-500")}>{status}</span>
  );
}

export default function REProperties() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ApartmentStatus | "all">("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [selected, setSelected] = useState<ApartmentUnit | null>(null);

  const filtered = APARTMENT_UNITS
    .filter((a) => {
      const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
        (a.clientName ?? "").toLowerCase().includes(search.toLowerCase()) ||
        (a.salespersonName ?? "").toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || a.status === statusFilter;
      const matchType = typeFilter === "all" || a.type === typeFilter;
      return matchSearch && matchStatus && matchType;
    })
    .sort((a, b) => {
      if (sortKey === "name") return a.name.localeCompare(b.name);
      if (sortKey === "totalValue") return b.totalValue - a.totalValue;
      if (sortKey === "area") return b.area - a.area;
      if (sortKey === "visitCount") return b.visitCount - a.visitCount;
      return 0;
    });

  const types = Array.from(new Set(APARTMENT_UNITS.map((a) => a.type)));

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#000080]">Properties Inventory</h2>
          <p className="text-sm text-slate-500">{APARTMENT_UNITS.length} total units across all blocks</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, client, salesperson…"
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as ApartmentStatus | "all")}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
          <option value="all">All Status</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
          <option value="reserved">Reserved</option>
          <option value="under_construction">Under Construction</option>
        </select>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
          <option value="all">All Types</option>
          {types.map((t) => <option key={t} value={t}>{t.toUpperCase()}</option>)}
        </select>
        <select value={sortKey} onChange={(e) => setSortKey(e.target.value as SortKey)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
          <option value="name">Sort: Name</option>
          <option value="totalValue">Sort: Price ↓</option>
          <option value="area">Sort: Area ↓</option>
          <option value="visitCount">Sort: Visits ↓</option>
        </select>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
          <button onClick={() => setViewMode("grid")} className={cn("px-3 py-1 rounded-md text-xs font-semibold", viewMode === "grid" ? "bg-white shadow text-[#000080]" : "text-slate-500")}>Grid</button>
          <button onClick={() => setViewMode("table")} className={cn("px-3 py-1 rounded-md text-xs font-semibold", viewMode === "table" ? "bg-white shadow text-[#000080]" : "text-slate-500")}>Table</button>
        </div>
      </div>

      {/* Results count */}
      <div className="text-xs text-slate-500 font-medium">{filtered.length} unit(s) found</div>

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((apt) => (
            <div key={apt.id}
              onClick={() => setSelected(apt)}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md hover:border-blue-300 cursor-pointer transition-all group">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                  <Home size={18} className="text-slate-500" />
                </div>
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border", STATUS_COLORS[apt.status])}>
                  {apt.status.replace(/_/g, " ")}
                </span>
              </div>
              <div className="font-bold text-sm text-[#000080] mb-1">{apt.name}</div>
              <div className="text-xs text-slate-500 flex items-center gap-2 mb-3">
                <span>{apt.type.toUpperCase()}</span>
                <span>·</span>
                <span>Floor {apt.floor}</span>
                <span>·</span>
                <span>{apt.area} sqft</span>
              </div>

              {/* Price */}
              <div className="text-lg font-extrabold text-emerald-700 mb-2">{fmtNPR(apt.totalValue, true)}</div>

              {/* Construction progress */}
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400 capitalize">{apt.progressStatus.replace(/_/g, " ")}</span>
                  <span className="font-bold text-slate-600">{apt.constructionPct}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div className={cn("h-1.5 rounded-full", PROGRESS_COLORS[apt.progressStatus])} style={{ width: `${apt.constructionPct}%` }} />
                </div>
              </div>

              {/* Installments */}
              <div className="flex gap-1 mb-3">
                {apt.installments.map((ins) => (
                  <InstallmentBadge key={ins.number} status={ins.status} />
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1"><Users size={10} /> {apt.visitCount} visits</span>
                {apt.clientName
                  ? <span className="text-emerald-600 font-semibold truncate max-w-[100px]">{apt.clientName}</span>
                  : <span className="text-slate-400">{apt.salespersonName}</span>
                }
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-4 text-center py-16 text-slate-400">
              <Home size={36} className="mx-auto mb-3 opacity-40" />
              <p className="font-medium">No properties match your filters</p>
            </div>
          )}
        </div>
      )}

      {/* Table View */}
      {viewMode === "table" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#000080] text-white text-xs uppercase">
                <tr>
                  <th className="px-4 py-3 text-left">Unit</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-right">Price</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-center">Progress</th>
                  <th className="px-4 py-3 text-left">Client / SP</th>
                  <th className="px-4 py-3 text-center">Installments</th>
                  <th className="px-4 py-3 text-center">Visits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((apt) => (
                  <tr key={apt.id} onClick={() => setSelected(apt)} className="hover:bg-slate-50 cursor-pointer">
                    <td className="px-4 py-3">
                      <div className="font-semibold">{apt.name}</div>
                      <div className="text-xs text-slate-400">Floor {apt.floor} · {apt.area} sqft</div>
                    </td>
                    <td className="px-4 py-3 uppercase font-semibold text-slate-600">{apt.type}</td>
                    <td className="px-4 py-3 text-right font-bold text-emerald-700">{fmtNPR(apt.totalValue, true)}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border", STATUS_COLORS[apt.status])}>
                        {apt.status.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="text-xs font-bold">{apt.constructionPct}%</div>
                    </td>
                    <td className="px-4 py-3">
                      {apt.clientName ? (
                        <div>
                          <div className="font-semibold text-blue-700">{apt.clientName}</div>
                          <div className="text-xs text-slate-400">{apt.salespersonName}</div>
                        </div>
                      ) : <span className="text-slate-400">{apt.salespersonName}</span>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex gap-1 justify-center">
                        {apt.installments.map((ins) => <InstallmentBadge key={ins.number} status={ins.status} />)}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center font-bold text-slate-600">{apt.visitCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-[#000080]">{selected.name}</h3>
                <p className="text-sm text-slate-500">{selected.type.toUpperCase()} · Floor {selected.floor} · {selected.area} sqft</p>
              </div>
              <button onClick={() => setSelected(null)} className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50">
                <X size={16} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Selling Price</div>
                  <div className="text-xl font-extrabold text-emerald-700">{fmtNPR(selected.totalValue)}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Paid So Far</div>
                  <div className="text-xl font-extrabold text-blue-700">{fmtNPR(selected.paidAmount)}</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Remaining Balance</div>
                  <div className={cn("text-xl font-extrabold", selected.remainingBalance > 0 ? "text-amber-600" : "text-emerald-600")}>
                    {fmtNPR(selected.remainingBalance)}
                  </div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 mb-1">Status</div>
                  <span className={cn("text-xs font-bold px-2 py-1 rounded-full uppercase border", STATUS_COLORS[selected.status])}>
                    {selected.status.replace(/_/g, " ")}
                  </span>
                </div>
              </div>

              {/* Installments */}
              <div>
                <h4 className="font-bold text-slate-700 mb-2 text-sm">Installment Plan</h4>
                <div className="space-y-2">
                  {selected.installments.map((ins) => (
                    <div key={ins.number} className={cn("flex items-center justify-between p-3 rounded-xl border", ins.status === "paid" ? "bg-emerald-50 border-emerald-200" : ins.status === "partial" ? "bg-amber-50 border-amber-200" : "bg-slate-50 border-slate-200")}>
                      <div>
                        <div className="text-sm font-bold">Installment {ins.number}</div>
                        <div className="text-xs text-slate-500">{ins.dueDate ? `Due: ${ins.dueDate}` : "Date TBD"}</div>
                        {ins.notes && <div className="text-xs text-slate-400 italic">{ins.notes}</div>}
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-sm">{fmtNPR(ins.amount)}</div>
                        {ins.paidAmount > 0 && <div className="text-xs text-emerald-600">Paid: {fmtNPR(ins.paidAmount)}</div>}
                        <InstallmentBadge status={ins.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="font-bold text-slate-700 mb-2 text-sm">Amenities</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.amenities.map((a) => (
                    <span key={a} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-lg font-medium">{a}</span>
                  ))}
                </div>
              </div>

              {/* Client info */}
              {selected.clientName && (
                <div className="bg-blue-50 rounded-xl p-3">
                  <div className="text-xs text-blue-700 font-bold mb-1">BUYER</div>
                  <div className="font-bold">{selected.clientName}</div>
                  <div className="text-sm text-slate-600">{selected.clientPhone}</div>
                  {selected.saleDate && <div className="text-xs text-slate-500 mt-1">Sale Date: {selected.saleDate}</div>}
                </div>
              )}

              {selected.remarksNotes && (
                <div className="bg-amber-50 rounded-xl p-3 text-sm text-amber-800">
                  <span className="font-bold">Notes: </span>{selected.remarksNotes}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

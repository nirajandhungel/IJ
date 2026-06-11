import React, { useState } from "react";
import { Search, Filter } from "lucide-react";
import { useAppStore } from "../../../store/useAppStore";
import { LAB_CLIENTS } from "../../../data/mockData";
import ClientCard from "../../../components/crm/ClientCard";
import { cn } from "../../../lib/utils";

const FILTERS = ["All", "Hospital", "Clinic", "Corporate", "Doctor", "Diagnostic"] as const;

export default function ClientList() {
  const { currentUser, setSelectedClient } = useAppStore();
  const spId = currentUser.salespersonId ?? "sp1";
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("All");

  const clients = LAB_CLIENTS
    .filter((c) => c.assignedSalespersonId === spId)
    .filter((c) => filter === "All" || c.type === filter.toLowerCase())
    .filter((c) => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Clients</h1>
          <p className="text-sm text-slate-500 mt-1">{clients.length} clients · {LAB_CLIENTS.filter(c => c.assignedSalespersonId === spId).length} total</p>
        </div>
      </div>

      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clients by name or city…"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#000080]/20"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-3 py-2 rounded-lg text-xs font-bold border transition-colors",
                filter === f
                  ? "bg-[#000080] text-white border-[#000080]"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Clients grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {clients.map((c) => (
          <ClientCard key={c.id} client={c} onClick={() => setSelectedClient(c.id)} />
        ))}
        {clients.length === 0 && (
          <div className="col-span-3 text-center py-16 text-slate-400 bg-white rounded-xl border border-dashed border-slate-200">
            No clients match your search.
          </div>
        )}
      </div>
    </div>
  );
}

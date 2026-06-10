import React, { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import BusinessCard from "../../components/ui/BusinessCard";
import { useAppStore } from "../../store/useAppStore";
import { fmtNPR } from "../../lib/utils";

export default function Businesses() {
  const { businesses } = useAppStore();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"revenue" | "profit" | "growth">("revenue");

  const filtered = businesses
    .filter((b) => b.name.toLowerCase().includes(search.toLowerCase()) || b.type.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b[sort] - a[sort]);

  const totalRevenue = businesses.reduce((a, b) => a + b.revenue, 0);
  const totalProfit = businesses.reduce((a, b) => a + b.profit, 0);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Business Portfolio</h2>
          <p className="text-sm text-muted mt-0.5">
            6 active businesses · {fmtNPR(totalRevenue, true)} total revenue · {fmtNPR(totalProfit, true)} group profit
          </p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search businesses…"
              className="input pl-9 w-52 text-sm"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as any)}
            className="input w-36 text-sm cursor-pointer"
          >
            <option value="revenue">Sort by Revenue</option>
            <option value="profit">Sort by Profit</option>
            <option value="growth">Sort by Growth</option>
          </select>
        </div>
      </div>

      {/* Summary band */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {businesses.map((b) => (
          <div key={b.id} className="card p-3 text-center cursor-pointer hover:shadow-elevated transition-shadow"
            onClick={() => {}}>
            <div className="text-xl mb-1">{b.icon}</div>
            <div className="text-[10px] text-muted leading-tight">{b.name.split(" ")[0]}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((b) => <BusinessCard key={b.id} business={b} />)}
      </div>
    </div>
  );
}

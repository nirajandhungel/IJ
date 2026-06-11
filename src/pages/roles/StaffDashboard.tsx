import React from "react";
import { Plus, ClipboardList, TrendingUp, Wallet, Wrench, Package, Home } from "lucide-react";
import KpiCard from "../../components/shared/KpiCard";
import { useAppStore } from "../../store/useAppStore";
import { BUSINESSES, FACTORY_ORDERS, INVENTORY, PROPERTIES, RENT_COLLECTIONS, MAINTENANCE, TASKS } from "../../data/mockData";
import { fmtNPR, pct, businessTypeLabel } from "../../lib/utils";

export default function StaffDashboard() {
  const { setPage, assignedBusinessId, currentUser } = useAppStore();
  const biz = BUSINESSES.find((b) => b.id === assignedBusinessId) ?? BUSINESSES[1];
  const myTasks = TASKS.filter((t) => t.businessId === biz.id);

  const factoryKpis = () => {
    const openOrders = FACTORY_ORDERS.filter((o) => o.status !== "delivered").length;
    const stockValue = INVENTORY.reduce((a, i) => a + i.totalValue, 0);
    return [
      { label: "Revenue", value: fmtNPR(biz.revenue, true), icon: <TrendingUp size={18} /> },
      { label: "Collections", value: fmtNPR(biz.collectionAchieved, true), icon: <Wallet size={18} /> },
      { label: "Open Orders", value: String(openOrders), icon: <Package size={18} /> },
      { label: "Inventory Value", value: fmtNPR(stockValue, true), icon: <Package size={18} /> },
    ];
  };

  const apartmentKpis = () => {
    const occupied = PROPERTIES.filter((p) => p.status === "occupied").length;
    const rentCollected = RENT_COLLECTIONS.reduce((a, r) => a + r.collected, 0);
    const rentTarget = RENT_COLLECTIONS.reduce((a, r) => a + r.amount, 0);
    const openMaint = MAINTENANCE.filter((m) => m.status !== "resolved").length;
    return [
      { label: "Occupancy", value: `${pct(occupied, PROPERTIES.length)}%`, icon: <Home size={18} /> },
      { label: "Rent Collected", value: fmtNPR(rentCollected, true), icon: <Wallet size={18} /> },
      { label: "Monthly Revenue", value: fmtNPR(biz.revenue, true), icon: <TrendingUp size={18} /> },
      { label: "Open Maintenance", value: String(openMaint), icon: <Wrench size={18} /> },
    ];
  };

  const kpis = biz.type === "apartment" ? apartmentKpis() : factoryKpis();
  const overviewPage = biz.type === "apartment" ? "apartment-overview" : "factory-overview";

  return (
    <div className="p-6 space-y-6 animate-fade-in bg-slate-50 min-h-full">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">{businessTypeLabel(biz.type)} Operations</h2>
          <p className="text-sm text-slate-500 mt-1">{currentUser.name} · {biz.name}</p>
        </div>
        <button onClick={() => setPage("ops-dataentry")} className="flex items-center gap-2 px-4 py-2.5 bg-[#000080] text-white rounded-xl text-sm font-bold">
          <Plus size={16} /> New Entry
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => <KpiCard key={k.label} label={k.label} value={k.value} icon={k.icon} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Quick Actions</div>
          <div className="grid grid-cols-2 gap-3">
            {biz.type === "factory" ? (
              <>
                <button onClick={() => setPage("ops-dataentry")} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
                  <Package size={20} className="text-[#000080] mb-2" />
                  <div className="font-semibold text-sm">Production Log</div>
                  <div className="text-xs text-slate-500">Record daily output</div>
                </button>
                <button onClick={() => setPage("ops-dataentry")} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
                  <ClipboardList size={20} className="text-[#000080] mb-2" />
                  <div className="font-semibold text-sm">Order Update</div>
                  <div className="text-xs text-slate-500">Update order status</div>
                </button>
                <button onClick={() => setPage("factory-inventory")} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
                  <Package size={20} className="text-[#000080] mb-2" />
                  <div className="font-semibold text-sm">Inventory</div>
                  <div className="text-xs text-slate-500">Stock levels</div>
                </button>
                <button onClick={() => setPage("factory-collections")} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
                  <Wallet size={20} className="text-[#000080] mb-2" />
                  <div className="font-semibold text-sm">Collection Entry</div>
                  <div className="text-xs text-slate-500">Record payment received</div>
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setPage("ops-dataentry")} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
                  <Wallet size={20} className="text-[#000080] mb-2" />
                  <div className="font-semibold text-sm">Rent Collection</div>
                  <div className="text-xs text-slate-500">Record tenant payment</div>
                </button>
                <button onClick={() => setPage("ops-dataentry")} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
                  <Wrench size={20} className="text-[#000080] mb-2" />
                  <div className="font-semibold text-sm">Maintenance Log</div>
                  <div className="text-xs text-slate-500">Log repair request</div>
                </button>
                <button onClick={() => setPage("apartment-tenants")} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
                  <Home size={20} className="text-[#000080] mb-2" />
                  <div className="font-semibold text-sm">Tenants</div>
                  <div className="text-xs text-slate-500">Manage tenants</div>
                </button>
                <button onClick={() => setPage("apartment-properties")} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-left">
                  <Home size={20} className="text-[#000080] mb-2" />
                  <div className="font-semibold text-sm">Properties</div>
                  <div className="text-xs text-slate-500">Unit status</div>
                </button>
              </>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-bold text-slate-800 uppercase tracking-wider">My Tasks</div>
            <button onClick={() => setPage("ops-tasks")} className="text-xs text-[#000080] font-semibold">View all</button>
          </div>
          <div className="space-y-2">
            {myTasks.length === 0 ? (
              <div className="text-sm text-slate-500 italic">No open tasks.</div>
            ) : myTasks.map((t) => (
              <div key={t.id} className="p-3 bg-slate-50 rounded-lg text-sm">
                <div className="font-semibold">{t.title}</div>
                <div className="text-xs text-slate-500 mt-1">Due {t.dueDate} · {t.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button onClick={() => setPage(overviewPage)} className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-[#000080] hover:bg-slate-50">
        View full {businessTypeLabel(biz.type)} overview →
      </button>
    </div>
  );
}

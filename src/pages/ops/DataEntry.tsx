import React, { useState } from "react";
import { Save, CheckCircle, Clock, XCircle } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { BUSINESSES, LAB_CLIENTS, TENANTS, FACTORY_ORDERS } from "../../data/mockData";
import { fmtNPR, cn, businessTypeLabel } from "../../lib/utils";
import type { SalesEntry } from "../../types";

type EntryTab = "sales" | "collection" | "production" | "rent" | "maintenance";

export default function DataEntry() {
  const { currentRole, assignedBusinessId, currentUser, salesEntries, addSalesEntry, approveSalesEntry, rejectSalesEntry } = useAppStore();
  const biz = BUSINESSES.find((b) => b.id === assignedBusinessId) ?? BUSINESSES[0];
  const canApprove = currentRole === "owner" || currentRole === "gm" || currentRole === "manager";

  const defaultTab: EntryTab = biz.type === "laboratory" ? "sales" : biz.type === "factory" ? "production" : "rent";
  const [tab, setTab] = useState<EntryTab>(defaultTab);
  const [saved, setSaved] = useState(false);

  const [salesForm, setSalesForm] = useState({ clientName: "", product: "Lab Services", quantity: "1", revenue: "" });
  const [collectionForm, setCollectionForm] = useState({ clientName: "", amount: "", method: "bank_transfer" });
  const [productionForm, setProductionForm] = useState({ product: "", quantity: "", notes: "" });
  const [rentForm, setRentForm] = useState({ tenantId: "", amount: "", month: "Jun 2025" });
  const [maintForm, setMaintForm] = useState({ unitNumber: "", issue: "", priority: "medium" });

  const myEntries = salesEntries.filter((e) => e.businessId === biz.id);
  const pendingEntries = salesEntries.filter((e) => e.status === "pending");

  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const submitSales = () => {
    if (!salesForm.clientName || !salesForm.revenue) return;
    addSalesEntry({
      id: `se-${Date.now()}`, date: new Date().toISOString().slice(0, 10),
      businessId: biz.id, businessName: biz.name,
      clientName: salesForm.clientName, product: salesForm.product,
      quantity: Number(salesForm.quantity), revenue: Number(salesForm.revenue),
      staffId: currentUser.userId, staffName: currentUser.name,
      status: currentRole === "salesperson" ? "pending" : "approved",
    });
    setSalesForm({ clientName: "", product: "Lab Services", quantity: "1", revenue: "" });
    flash();
  };

  const tabs: { id: EntryTab; label: string; show: boolean }[] = [
    { id: "sales", label: "Sales Entry", show: biz.type === "laboratory" },
    { id: "collection", label: "Collection Entry", show: biz.type === "laboratory" || biz.type === "factory" },
    { id: "production", label: "Production Log", show: biz.type === "factory" },
    { id: "rent", label: "Rent Collection", show: biz.type === "apartment" },
    { id: "maintenance", label: "Maintenance Log", show: biz.type === "apartment" },
  ];

  return (
    <div className="p-6 space-y-6 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Data Entry Centre</h2>
        <p className="text-sm text-slate-500 mt-1">{currentUser.name} · {biz.name} · {businessTypeLabel(biz.type)}</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-800">
          <CheckCircle size={16} /> Entry saved successfully
        </div>
      )}

      <div className="flex gap-1 border-b border-slate-200 overflow-x-auto">
        {tabs.filter((t) => t.show).map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={cn("px-4 py-3 text-sm font-bold border-b-2 whitespace-nowrap transition-all", tab === t.id ? "border-[#000080] text-[#000080]" : "border-transparent text-slate-500 hover:text-slate-800")}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          {tab === "sales" && (
            <div className="space-y-4">
              <div className="text-sm font-bold text-slate-800">Record Sale / Invoice</div>
              <div>
                <label className="label">Client</label>
                <select value={salesForm.clientName} onChange={(e) => setSalesForm({ ...salesForm, clientName: e.target.value })} className="input">
                  <option value="">Select client…</option>
                  {LAB_CLIENTS.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Service / Product</label>
                <input value={salesForm.product} onChange={(e) => setSalesForm({ ...salesForm, product: e.target.value })} className="input" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Quantity</label><input type="number" value={salesForm.quantity} onChange={(e) => setSalesForm({ ...salesForm, quantity: e.target.value })} className="input" /></div>
                <div><label className="label">Amount (NPR)</label><input type="number" value={salesForm.revenue} onChange={(e) => setSalesForm({ ...salesForm, revenue: e.target.value })} className="input" placeholder="0" /></div>
              </div>
              {currentRole === "salesperson" && <p className="text-xs text-amber-600">Sales entries require manager approval.</p>}
              <button onClick={submitSales} className="btn-primary flex items-center gap-2"><Save size={14} /> Submit Sale</button>
            </div>
          )}

          {tab === "collection" && (
            <div className="space-y-4">
              <div className="text-sm font-bold text-slate-800">Record Collection</div>
              <div><label className="label">Client / Customer</label><input value={collectionForm.clientName} onChange={(e) => setCollectionForm({ ...collectionForm, clientName: e.target.value })} className="input" placeholder="Client name" /></div>
              <div><label className="label">Amount (NPR)</label><input type="number" value={collectionForm.amount} onChange={(e) => setCollectionForm({ ...collectionForm, amount: e.target.value })} className="input" /></div>
              <div><label className="label">Payment Method</label>
                <select value={collectionForm.method} onChange={(e) => setCollectionForm({ ...collectionForm, method: e.target.value })} className="input">
                  <option value="cash">Cash</option><option value="cheque">Cheque</option><option value="bank_transfer">Bank Transfer</option>
                </select>
              </div>
              <button onClick={flash} className="btn-primary flex items-center gap-2"><Save size={14} /> Record Collection</button>
            </div>
          )}

          {tab === "production" && (
            <div className="space-y-4">
              <div className="text-sm font-bold text-slate-800">Production Log</div>
              <div><label className="label">Product</label>
                <select value={productionForm.product} onChange={(e) => setProductionForm({ ...productionForm, product: e.target.value })} className="input">
                  <option value="">Select product…</option>
                  <option value="TMT Rods 12mm">TMT Rods 12mm</option>
                  <option value="Wire Rods">Wire Rods</option>
                  <option value="Steel Billets">Steel Billets</option>
                </select>
              </div>
              <div><label className="label">Output (MT)</label><input type="number" value={productionForm.quantity} onChange={(e) => setProductionForm({ ...productionForm, quantity: e.target.value })} className="input" /></div>
              <div><label className="label">Notes</label><textarea value={productionForm.notes} onChange={(e) => setProductionForm({ ...productionForm, notes: e.target.value })} className="input" rows={2} /></div>
              <button onClick={flash} className="btn-primary flex items-center gap-2"><Save size={14} /> Log Production</button>
            </div>
          )}

          {tab === "rent" && (
            <div className="space-y-4">
              <div className="text-sm font-bold text-slate-800">Rent Collection Entry</div>
              <div><label className="label">Tenant</label>
                <select value={rentForm.tenantId} onChange={(e) => setRentForm({ ...rentForm, tenantId: e.target.value })} className="input">
                  <option value="">Select tenant…</option>
                  {TENANTS.map((t) => <option key={t.id} value={t.id}>{t.name} — Unit {t.unitNumber}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Month</label><input value={rentForm.month} onChange={(e) => setRentForm({ ...rentForm, month: e.target.value })} className="input" /></div>
                <div><label className="label">Amount (NPR)</label><input type="number" value={rentForm.amount} onChange={(e) => setRentForm({ ...rentForm, amount: e.target.value })} className="input" /></div>
              </div>
              <button onClick={flash} className="btn-primary flex items-center gap-2"><Save size={14} /> Record Rent</button>
            </div>
          )}

          {tab === "maintenance" && (
            <div className="space-y-4">
              <div className="text-sm font-bold text-slate-800">Maintenance Request</div>
              <div><label className="label">Unit Number</label><input value={maintForm.unitNumber} onChange={(e) => setMaintForm({ ...maintForm, unitNumber: e.target.value })} className="input" placeholder="e.g. 201" /></div>
              <div><label className="label">Issue Description</label><textarea value={maintForm.issue} onChange={(e) => setMaintForm({ ...maintForm, issue: e.target.value })} className="input" rows={2} /></div>
              <div><label className="label">Priority</label>
                <select value={maintForm.priority} onChange={(e) => setMaintForm({ ...maintForm, priority: e.target.value })} className="input">
                  <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                </select>
              </div>
              <button onClick={flash} className="btn-primary flex items-center gap-2"><Save size={14} /> Submit Request</button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {canApprove && pendingEntries.length > 0 && (
            <div className="bg-white border border-amber-200 rounded-xl p-5 shadow-sm">
              <div className="text-sm font-bold text-amber-800 mb-3 flex items-center gap-2"><Clock size={16} /> Pending Approvals ({pendingEntries.length})</div>
              <div className="space-y-2">
                {pendingEntries.map((e) => (
                  <div key={e.id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg text-sm">
                    <div>
                      <div className="font-semibold">{e.clientName}</div>
                      <div className="text-xs text-slate-500">{e.staffName} · {e.date} · {fmtNPR(e.revenue, true)}</div>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => approveSalesEntry(e.id)} className="p-1.5 bg-emerald-100 text-emerald-700 rounded"><CheckCircle size={14} /></button>
                      <button onClick={() => rejectSalesEntry(e.id)} className="p-1.5 bg-red-100 text-red-700 rounded"><XCircle size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="text-sm font-bold text-slate-800 mb-3">Recent Entries</div>
            {myEntries.length === 0 ? (
              <div className="text-sm text-slate-500 italic py-4 text-center">No entries yet. Submit your first record above.</div>
            ) : (
              <div className="space-y-2">
                {myEntries.slice(0, 8).map((e: SalesEntry) => (
                  <div key={e.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg text-sm">
                    <div>
                      <div className="font-semibold">{e.clientName}</div>
                      <div className="text-xs text-slate-500">{e.date} · {e.product}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{fmtNPR(e.revenue, true)}</div>
                      <span className={cn("text-[10px] font-bold uppercase", e.status === "approved" ? "text-emerald-600" : e.status === "pending" ? "text-amber-600" : "text-red-600")}>{e.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {biz.type === "factory" && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div className="text-sm font-bold text-slate-800 mb-3">Active Orders</div>
              {FACTORY_ORDERS.filter((o) => o.status !== "delivered").map((o) => (
                <div key={o.id} className="text-sm py-2 border-b border-slate-100 last:border-0">
                  <div className="font-semibold">{o.client} — {o.product}</div>
                  <div className="text-xs text-slate-500">{o.quantity} units · {o.status}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

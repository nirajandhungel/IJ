import React, { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { useAppStore } from "../../../store/useAppStore";
import { LAB_CLIENTS } from "../../../data/mockData";

export default function AddSale() {
  const { setCrmView, currentUser, addSalesEntry } = useAppStore();
  const spId = currentUser.salespersonId ?? "sp1";
  const myClients = LAB_CLIENTS.filter((c) => c.assignedSalespersonId === spId);
  const [form, setForm] = useState({ clientId: "", date: new Date().toISOString().slice(0, 10), invoiceNumber: "", serviceType: "Pathology Panel", amount: "", expectedPayment: "", notes: "" });
  const [saved, setSaved] = useState(false);

  const submit = () => {
    const client = myClients.find((c) => c.id === form.clientId);
    if (!client || !form.amount) return;
    addSalesEntry({
      id: `se-${Date.now()}`, date: form.date, businessId: "b1", businessName: "Shrestha Diagnostics Lab",
      clientName: client.name, product: form.serviceType, quantity: 1, revenue: Number(form.amount),
      staffId: spId, staffName: currentUser.name, status: "pending",
    });
    setSaved(true);
    setTimeout(() => setCrmView("home"), 1200);
  };

  return (
    <div className="p-6 animate-fade-in pb-24">
      <div className="w-full bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <button onClick={() => setCrmView("home")} className="flex items-center gap-1 text-sm text-slate-500 mb-6 hover:text-[#000080]"><ArrowLeft size={16} /> Cancel</button>
      <h1 className="text-xl font-extrabold text-slate-900 mb-1">Add Sale</h1>
      <p className="text-sm text-slate-500 mb-6">Record invoice in under 30 seconds</p>
      {saved && <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-800 font-semibold">Sale submitted for approval!</div>}
      <div className="space-y-4">
        <div><label className="label">Client *</label>
          <select value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })} className="input text-base py-3">
            <option value="">Select client…</option>
            {myClients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Date</label><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input py-3" /></div>
          <div><label className="label">Invoice #</label><input value={form.invoiceNumber} onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })} placeholder="LAB-2025-" className="input py-3" /></div>
        </div>
        <div><label className="label">Service Type</label>
          <select value={form.serviceType} onChange={(e) => setForm({ ...form, serviceType: e.target.value })} className="input py-3">
            {["Pathology Panel", "Hematology", "Biochemistry", "Microbiology", "Molecular Diagnostics", "Routine Tests"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div><label className="label">Amount (NPR) *</label><input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" className="input text-2xl font-bold py-4 text-center" /></div>
        <div><label className="label">Expected Payment Date</label><input type="date" value={form.expectedPayment} onChange={(e) => setForm({ ...form, expectedPayment: e.target.value })} className="input py-3" /></div>
        <div><label className="label">Notes</label><textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className="input" placeholder="Optional notes…" /></div>
        <button onClick={submit} className="w-full flex items-center justify-center gap-2 py-4 bg-[#000080] text-white rounded-xl text-base font-bold active:scale-[0.98] hover:bg-[#000066] transition-all shadow-md mt-4">
          <Save size={18} /> Submit Sale
        </button>
      </div>
      </div>
    </div>
  );
}

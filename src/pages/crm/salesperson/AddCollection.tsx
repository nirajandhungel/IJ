import React, { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { useAppStore } from "../../../store/useAppStore";
import { LAB_CLIENTS, LAB_INVOICES } from "../../../data/mockData";
import { fmtNPR } from "../../../lib/utils";

export default function AddCollection() {
  const { setCrmView, currentUser } = useAppStore();
  const spId = currentUser.salespersonId ?? "sp1";
  const myClients = LAB_CLIENTS.filter((c) => c.assignedSalespersonId === spId);
  const [form, setForm] = useState({ clientId: "", invoiceId: "", date: new Date().toISOString().slice(0, 10), amount: "", method: "bank_transfer", reference: "", notes: "" });
  const [saved, setSaved] = useState(false);
  const clientInvoices = LAB_INVOICES.filter((i) => i.clientId === form.clientId && i.outstanding > 0);

  const submit = () => {
    if (!form.clientId || !form.amount) return;
    setSaved(true);
    setTimeout(() => setCrmView("home"), 1200);
  };

  return (
    <div className="p-6 animate-fade-in pb-24">
      <div className="w-full bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <button onClick={() => setCrmView("home")} className="flex items-center gap-1 text-sm text-slate-500 mb-6 hover:text-[#000080]"><ArrowLeft size={16} /> Cancel</button>
      <h1 className="text-xl font-extrabold text-slate-900 mb-6">Record Collection</h1>
      {saved && <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-800 font-semibold">Collection recorded!</div>}
      <div className="space-y-4">
        <div><label className="label">Client *</label>
          <select value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value, invoiceId: "" })} className="input py-3">
            <option value="">Select client…</option>
            {myClients.map((c) => <option key={c.id} value={c.id}>{c.name} — {fmtNPR(c.outstanding, true)} due</option>)}
          </select>
        </div>
        {clientInvoices.length > 0 && (
          <div><label className="label">Invoice</label>
            <select value={form.invoiceId} onChange={(e) => { const inv = clientInvoices.find((i) => i.id === e.target.value); setForm({ ...form, invoiceId: e.target.value, amount: inv ? String(inv.outstanding) : form.amount }); }} className="input py-3">
              <option value="">Select invoice…</option>
              {clientInvoices.map((i) => <option key={i.id} value={i.id}>{i.invoiceNumber} — {fmtNPR(i.outstanding, true)}</option>)}
            </select>
          </div>
        )}
        <div><label className="label">Collection Date</label><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input py-3" /></div>
        <div><label className="label">Amount (NPR) *</label><input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="input text-2xl font-bold py-4 text-center" /></div>
        <div><label className="label">Payment Method</label>
          <div className="grid grid-cols-3 gap-2">
            {[{ id: "cash", l: "Cash" }, { id: "cheque", l: "Cheque" }, { id: "bank_transfer", l: "Bank" }].map((m) => (
              <button key={m.id} onClick={() => setForm({ ...form, method: m.id })} className={`py-3 rounded-xl text-sm font-semibold border ${form.method === m.id ? "bg-[#000080] text-white border-[#000080]" : "bg-white border-slate-200"}`}>{m.l}</button>
            ))}
          </div>
        </div>
        <div><label className="label">Reference Number</label><input value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} className="input py-3" placeholder="Cheque / transaction ref" /></div>
        <button onClick={submit} className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 transition-colors text-white rounded-xl text-base font-bold shadow-md mt-4">
          <Save size={18} /> Record Collection
        </button>
      </div>
      </div>
    </div>
  );
}

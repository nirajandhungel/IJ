import React, { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { useAppStore } from "../../../store/useAppStore";
import { LAB_CLIENTS } from "../../../data/mockData";

export default function VisitReportForm() {
  const { setCrmView, currentUser, selectedClientId, addVisitReport } = useAppStore();
  const spId = currentUser.salespersonId ?? "sp1";
  const myClients = LAB_CLIENTS.filter((c) => c.assignedSalespersonId === spId);
  const [form, setForm] = useState({
    clientId: selectedClientId ?? "", visitDate: new Date().toISOString().slice(0, 10),
    purpose: "Collection follow-up", notes: "", nextFollowup: "", potentialRevenue: "", collectionPromise: "", outcome: "neutral" as "positive" | "neutral" | "negative" | "collection_received",
  });
  const [saved, setSaved] = useState(false);

  const submit = () => {
    const client = myClients.find((c) => c.id === form.clientId);
    if (!client) return;
    addVisitReport({
      id: `vr-${Date.now()}`, clientId: client.id, clientName: client.name, salespersonId: spId,
      visitDate: form.visitDate, purpose: form.purpose, notes: form.notes, nextFollowup: form.nextFollowup,
      potentialRevenue: Number(form.potentialRevenue) || 0, collectionPromise: Number(form.collectionPromise) || 0, outcome: form.outcome,
    });
    setSaved(true);
    setTimeout(() => setCrmView("home"), 1200);
  };

  return (
    <div className="p-6 animate-fade-in pb-24">
      <div className="w-full bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <button onClick={() => setCrmView("home")} className="flex items-center gap-1 text-sm text-slate-500 mb-6 hover:text-[#000080]"><ArrowLeft size={16} /> Cancel</button>
      <h1 className="text-xl font-extrabold text-slate-900 mb-1">Visit Report</h1>
      <p className="text-sm text-slate-500 mb-6">Log your client visit — visible to manager</p>
      {saved && <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-800 font-semibold">Visit report submitted!</div>}
      <div className="space-y-4">
        <div><label className="label">Client *</label>
          <select value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })} className="input py-3">
            <option value="">Select client…</option>
            {myClients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div><label className="label">Visit Date</label><input type="date" value={form.visitDate} onChange={(e) => setForm({ ...form, visitDate: e.target.value })} className="input py-3" /></div>
        <div><label className="label">Purpose</label>
          <select value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} className="input py-3">
            {["Collection follow-up", "Relationship visit", "New business pitch", "Invoice dispute", "Routine check-in"].map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div><label className="label">Meeting Notes *</label><textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} className="input" placeholder="What happened during the visit?" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Potential Revenue</label><input type="number" value={form.potentialRevenue} onChange={(e) => setForm({ ...form, potentialRevenue: e.target.value })} className="input py-3" /></div>
          <div><label className="label">Collection Promise</label><input type="number" value={form.collectionPromise} onChange={(e) => setForm({ ...form, collectionPromise: e.target.value })} className="input py-3" /></div>
        </div>
        <div><label className="label">Next Follow-up Date</label><input type="date" value={form.nextFollowup} onChange={(e) => setForm({ ...form, nextFollowup: e.target.value })} className="input py-3" /></div>
        <div><label className="label">Outcome</label>
          <div className="grid grid-cols-2 gap-2">
            {[{ id: "positive", l: "Positive" }, { id: "neutral", l: "Neutral" }, { id: "negative", l: "Negative" }, { id: "collection_received", l: "Collected" }].map((o) => (
              <button key={o.id} onClick={() => setForm({ ...form, outcome: o.id as typeof form.outcome })} className={`py-2.5 rounded-xl text-sm font-semibold border ${form.outcome === o.id ? "bg-[#000080] text-white border-[#000080]" : "bg-white border-slate-200"}`}>{o.l}</button>
            ))}
          </div>
        </div>
        <button onClick={submit} className="w-full flex items-center justify-center gap-2 py-4 bg-violet-600 hover:bg-violet-700 transition-colors text-white rounded-xl text-base font-bold shadow-md mt-4">
          <Save size={18} /> Submit Visit Report
        </button>
      </div>
      </div>
    </div>
  );
}

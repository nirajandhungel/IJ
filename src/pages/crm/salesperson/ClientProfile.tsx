import React, { useState } from "react";
import { ArrowLeft, Phone, MessageCircle, MapPin } from "lucide-react";
import { useAppStore } from "../../../store/useAppStore";
import { LAB_CLIENTS, LAB_INVOICES, LAB_COLLECTIONS, CLIENT_ACTIVITIES } from "../../../data/mockData";
import { fmtNPR, cn } from "../../../lib/utils";
import RiskBadge from "../../../components/crm/RiskBadge";
import AgingWidget from "../../../components/crm/AgingWidget";

const TABS = ["Overview", "Invoices", "Collections", "Activities", "Tasks"] as const;

export default function ClientProfile() {
  const { selectedClientId, setCrmView, setSelectedClient, tasks, currentUser } = useAppStore();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
  const client = LAB_CLIENTS.find((c) => c.id === selectedClientId);
  if (!client) return null;

  const invoices = LAB_INVOICES.filter((i) => i.clientId === client.id);
  const collections = LAB_COLLECTIONS.filter((c) => c.clientName === client.name);
  const activities = CLIENT_ACTIVITIES.filter((a) => a.clientId === client.id);
  const clientTasks = tasks.filter((t) => t.clientId === client.id);

  return (
    <div className="p-6 animate-fade-in">
    <div className="max-w-4xl mx-auto">
      <div className="bg-[#000080] text-white px-6 pt-6 pb-8 rounded-xl mb-0">
        <button onClick={() => { setSelectedClient(null); setCrmView("clients"); }} className="flex items-center gap-1 text-sm text-white/80 mb-3">
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold">{client.name}</h1>
            <p className="text-sm text-white/70 capitalize mt-0.5">{client.type} · {client.city}</p>
            <p className="text-xs text-white/50 mt-1">{client.contactPerson} · {client.phone}</p>
          </div>
          <RiskBadge level={client.riskLevel} />
        </div>
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/10 rounded-lg p-2 text-center">
            <div className="text-[10px] text-white/60 uppercase">Outstanding</div>
            <div className="font-bold text-sm">{fmtNPR(client.outstanding, true)}</div>
          </div>
          <div className="bg-white/10 rounded-lg p-2 text-center">
            <div className="text-[10px] text-white/60 uppercase">Revenue</div>
            <div className="font-bold text-sm">{fmtNPR(client.totalRevenue, true)}</div>
          </div>
          <div className="bg-white/10 rounded-lg p-2 text-center">
            <div className="text-[10px] text-white/60 uppercase">Collected</div>
            <div className="font-bold text-sm">{fmtNPR(client.totalCollected, true)}</div>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <a href={`tel:${client.phone}`} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/20 rounded-lg text-sm font-semibold"><Phone size={16} /> Call</a>
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-emerald-500 rounded-lg text-sm font-semibold"><MessageCircle size={16} /> WhatsApp</button>
          <button onClick={() => setCrmView("visit")} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/20 rounded-lg text-sm font-semibold"><MapPin size={16} /> Visit</button>
        </div>
      </div>

      <div className="flex gap-1 px-4 -mt-3 overflow-x-auto">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn("px-3 py-2 text-xs font-bold rounded-lg whitespace-nowrap", tab === t ? "bg-white shadow text-[#000080]" : "text-slate-500")}>{t}</button>
        ))}
      </div>

      <div className="px-4 mt-4 space-y-3">
        {tab === "Overview" && (
          <>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-bold text-slate-500 uppercase mb-3">Aging Breakdown</div>
              <AgingWidget current={client.current} days30={client.days1_30} days60={client.days31_60} days90={client.days61_90 + client.days90plus} />
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              {[["Last Visit", client.lastVisitDate], ["Next Follow-up", client.nextFollowupDate], ["Last Payment", client.lastPaymentDate], ["Days Overdue", client.daysOverdue ? `${client.daysOverdue} days` : "—"]].map(([k, v]) => (
                <div key={k} className="flex justify-between py-1 border-b border-slate-100 last:border-0">
                  <span className="text-slate-500">{k}</span><span className="font-semibold">{v}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {tab === "Invoices" && invoices.map((inv) => (
          <div key={inv.id} className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex justify-between items-start">
              <div><div className="font-bold text-sm">{inv.invoiceNumber}</div><div className="text-xs text-slate-500">{inv.date} · {inv.serviceType}</div></div>
              <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", inv.status === "paid" ? "bg-emerald-100 text-emerald-700" : inv.status === "overdue" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700")}>{inv.status}</span>
            </div>
            <div className="flex justify-between mt-2 text-sm"><span className="font-bold">{fmtNPR(inv.amount, true)}</span><span className="text-red-600">Due: {fmtNPR(inv.outstanding, true)}</span></div>
          </div>
        ))}
        {tab === "Collections" && collections.map((c) => (
          <div key={c.id} className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between">
            <div><div className="font-semibold text-sm">{c.date}</div><div className="text-xs text-slate-500 capitalize">{c.method.replace("_", " ")}</div></div>
            <div className="font-bold text-emerald-700">{fmtNPR(c.amount, true)}</div>
          </div>
        ))}
        {tab === "Activities" && activities.map((a) => (
          <div key={a.id} className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1"><span className="text-[10px] font-bold uppercase bg-slate-100 px-2 py-0.5 rounded">{a.type}</span><span className="text-xs text-slate-500">{a.date}</span></div>
            <div className="text-sm">{a.description}</div>
          </div>
        ))}
        {tab === "Tasks" && (
          clientTasks.length === 0 ? <div className="text-center py-8 text-slate-500 text-sm">No tasks for this client</div>
          : clientTasks.map((t) => (
            <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="font-semibold text-sm">{t.title}</div>
              <div className="text-xs text-slate-500 mt-1">Due {t.dueDate} · {t.status}</div>
            </div>
          ))
        )}
      </div>
    </div>
    </div>
  );
}

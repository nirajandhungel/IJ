import React, { useState } from "react";
import { MessageCircle, CheckCheck, Check, Zap, Plus, Send } from "lucide-react";
import { SALESPEOPLE } from "../../data/mockData";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";
import type { WhatsAppMessage } from "../../types";

const TYPE_LABELS: Record<WhatsAppMessage["type"], { label: string; color: string; bg: string }> = {
  collection_reminder: { label: "Collection Reminder", color: "text-amber-700", bg: "bg-amber-50" },
  rent_reminder: { label: "Rent Reminder", color: "text-emerald-700", bg: "bg-emerald-50" },
  target_reminder: { label: "Target Reminder", color: "text-blue-700", bg: "bg-blue-50" },
  escalation: { label: "Escalation Notice", color: "text-red-700", bg: "bg-red-50" },
  daily_summary: { label: "Daily Summary", color: "text-violet-700", bg: "bg-violet-50" },
  monthly_summary: { label: "Monthly Summary", color: "text-indigo-700", bg: "bg-indigo-50" },
};

const STATUS_ICON = {
  sent: <Check size={12} className="text-slate-400" />,
  delivered: <CheckCheck size={12} className="text-slate-400" />,
  read: <CheckCheck size={12} className="text-blue-500" />,
  failed: <Check size={12} className="text-red-400" />,
};

const TEMPLATES = [
  { id: "collection_reminder", name: "Collection Reminder", preview: "Dear {client}, NPR {amount} remains outstanding..." },
  { id: "rent_reminder", name: "Rent Reminder", preview: "Dear {tenant}, your rent of NPR {amount} is due..." },
  { id: "target_reminder", name: "Target Reminder", preview: "Hi {name}, you are at {pct}% of your collection target..." },
  { id: "escalation", name: "Escalation Notice", preview: "ESCALATION: {client} account requires immediate attention..." },
  { id: "daily_summary", name: "Daily Summary", preview: "Daily Summary — Revenue | Collections | Alerts | Tasks" },
  { id: "monthly_summary", name: "Monthly Summary", preview: "Monthly Portfolio: Revenue | Profit | Collection % | Top Business" },
];

const AUTOMATION_RULES = [
  { id: "r1", name: "Daily Summary to Owner", trigger: "Every day at 7:00 AM", status: "active", lastSent: "Today 7:00 AM" },
  { id: "r2", name: "Monthly Portfolio Summary", trigger: "1st of every month", status: "active", lastSent: "Jun 1" },
  { id: "r3", name: "Collection Reminder (90+ days)", trigger: "When aging exceeds 90 days", status: "active", lastSent: "Today 10:30 AM" },
  { id: "r4", name: "Rent Overdue Alert", trigger: "Rent unpaid after 5th", status: "active", lastSent: "Today 9:15 AM" },
  { id: "r5", name: "Target Achievement Alert", trigger: "When target ≥ 100%", status: "active", lastSent: "Yesterday" },
];

export default function WhatsApp() {
  const { whatsappMessages, addWhatsAppMessage } = useAppStore();
  const [preview, setPreview] = useState<WhatsAppMessage | null>(whatsappMessages[0] ?? null);
  const [isComposing, setIsComposing] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("collection_reminder");
  const [bulkMode, setBulkMode] = useState(false);

  const stats = {
    sent: whatsappMessages.filter((m) => m.status === "sent").length,
    delivered: whatsappMessages.filter((m) => m.status === "delivered" || m.status === "read").length,
    failed: whatsappMessages.filter((m) => m.status === "failed").length,
  };

  const handleSend = () => {
    if (!newMessage.trim()) return;
    const recipients = bulkMode ? SALESPEOPLE.slice(0, 3) : [SALESPEOPLE[0]];
    recipients.forEach((sp) => {
      addWhatsAppMessage({
        id: `w-${Date.now()}-${sp.id}`,
        type: selectedTemplate as WhatsAppMessage["type"],
        recipient: sp.name, recipientRole: "Sales Representative", phone: sp.phone,
        message: newMessage.trim(), status: "sent", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        businessId: "b1", businessType: "laboratory",
      });
    });
    setNewMessage(""); setIsComposing(false);
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in bg-slate-50 min-h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">WhatsApp Automation</h2>
          <p className="text-sm text-slate-500 mt-1">Templates, bulk messaging, delivery tracking</p>
        </div>
        <button onClick={() => setIsComposing(true)} className="flex items-center gap-2 px-4 py-2 bg-[#000080] text-white rounded-xl text-sm font-bold">
          <Plus size={16} /> Compose
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[{ l: "Sent", v: stats.sent + stats.delivered, c: "#2563EB" }, { l: "Delivered", v: stats.delivered, c: "#059669" }, { l: "Failed", v: stats.failed, c: "#DC2626" }].map((s) => (
          <div key={s.l} className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <div className="text-xs font-bold text-slate-500 uppercase">{s.l}</div>
            <div className="text-2xl font-extrabold mt-1" style={{ color: s.c }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-sm font-bold mb-3">Message Log</div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {whatsappMessages.map((m) => {
                const tl = TYPE_LABELS[m.type];
                return (
                  <button key={m.id} onClick={() => { setPreview(m); setIsComposing(false); }} className={cn("w-full text-left p-3 rounded-lg border transition-colors", preview?.id === m.id ? "border-[#000080] bg-blue-50" : "border-slate-200 hover:bg-slate-50")}>
                    <div className="flex items-center justify-between">
                      <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded", tl.bg, tl.color)}>{tl.label}</span>
                      {STATUS_ICON[m.status]}
                    </div>
                    <div className="text-sm font-semibold mt-1 truncate">{m.recipient}</div>
                    <div className="text-xs text-slate-500">{m.time}</div>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-sm font-bold mb-3 flex items-center gap-2"><Zap size={14} /> Automation Rules</div>
            <div className="space-y-2">
              {AUTOMATION_RULES.map((r) => (
                <div key={r.id} className="text-xs p-2 bg-slate-50 rounded-lg">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-slate-500">{r.trigger}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5">
          {isComposing ? (
            <div className="space-y-4">
              <div className="text-sm font-bold">Compose Message</div>
              <div className="grid grid-cols-2 gap-2">
                {TEMPLATES.map((t) => (
                  <button key={t.id} onClick={() => { setSelectedTemplate(t.id); setNewMessage(t.preview); }} className={cn("text-left p-3 rounded-lg border text-xs", selectedTemplate === t.id ? "border-[#000080] bg-blue-50" : "border-slate-200")}>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-slate-500 mt-0.5 truncate">{t.preview}</div>
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={bulkMode} onChange={(e) => setBulkMode(e.target.checked)} /> Bulk messaging mode</label>
              <textarea value={newMessage} onChange={(e) => setNewMessage(e.target.value)} rows={4} className="w-full border border-slate-200 rounded-xl p-3 text-sm" placeholder="Type your message..." />
              <button onClick={handleSend} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold"><Send size={14} /> Send{bulkMode ? " to All" : ""}</button>
            </div>
          ) : preview ? (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle size={20} className="text-emerald-600" />
                <div>
                  <div className="font-bold">{preview.recipient}</div>
                  <div className="text-xs text-slate-500">{preview.recipientRole} · {preview.phone}</div>
                </div>
                <span className={cn("ml-auto text-[10px] font-bold px-2 py-0.5 rounded", TYPE_LABELS[preview.type].bg, TYPE_LABELS[preview.type].color)}>{TYPE_LABELS[preview.type].label}</span>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm whitespace-pre-wrap">{preview.message}</div>
              <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
                {STATUS_ICON[preview.status]} {preview.status} · {preview.time}
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-slate-500">Select a message to preview</div>
          )}
        </div>
      </div>
    </div>
  );
}

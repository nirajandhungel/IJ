import React, { useState } from "react";
import { MessageCircle, CheckCheck, Check, Zap, Plus, Send } from "lucide-react";
import { EMPLOYEES } from "../../data/mockData";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";
import type { WhatsAppMessage } from "../../types";

const TYPE_LABELS: Record<WhatsAppMessage["type"], { label: string; color: string; bg: string }> = {
  daily_summary: { label: "Daily Summary", color: "text-blue-700", bg: "bg-blue-50" },
  weekly_report: { label: "Weekly Report", color: "text-violet-700", bg: "bg-violet-50" },
  reminder: { label: "Reminder", color: "text-amber-700", bg: "bg-amber-50" },
  alert: { label: "Alert", color: "text-red-700", bg: "bg-red-50" },
  achievement: { label: "Achievement", color: "text-emerald-700", bg: "bg-emerald-50" },
};

const STATUS_ICON = {
  sent: <Check size={12} className="text-slate-400" />,
  delivered: <CheckCheck size={12} className="text-slate-400" />,
  read: <CheckCheck size={12} className="text-blue-500" />,
};

const AUTOMATION_RULES = [
  { id: "r1", name: "Daily Summary to Adarsha", trigger: "Every day at 7:00 AM", status: "active", lastSent: "Today 7:00 AM" },
  { id: "r2", name: "Weekly Report to Rabindra", trigger: "Every Monday at 8:00 AM", status: "active", lastSent: "Mon 8:00 AM" },
  { id: "r3", name: "Missed Entry Reminder", trigger: "If data not submitted by 2:30 PM", status: "active", lastSent: "Today 2:30 PM" },
  { id: "r4", name: "Target Achievement Alert", trigger: "When target ≥ 100%", status: "active", lastSent: "Today 11:45 AM" },
  { id: "r5", name: "Risk Alert to Manager", trigger: "When AI detects high-impact risk", status: "active", lastSent: "Today 10:00 AM" },
];

export default function WhatsApp() {
  const { whatsappMessages, addWhatsAppMessage, currentRole } = useAppStore();
  const [preview, setPreview] = useState<WhatsAppMessage | null>(null);
  const [isComposing, setIsComposing] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [selectedRecipient, setSelectedRecipient] = useState("all");

  // Default preview to the first message if none is selected and we're not composing
  React.useEffect(() => {
    if (!preview && !isComposing && whatsappMessages.length > 0) {
      setPreview(whatsappMessages[0]);
    }
  }, [whatsappMessages, preview, isComposing]);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    let recipients = [];
    if (selectedRecipient === "all") {
      recipients = EMPLOYEES.slice(0, 3); // For demo, pick 3 to simulate broadcast
    } else {
      const emp = EMPLOYEES.find(e => e.id === selectedRecipient);
      if (emp) recipients.push(emp);
    }

    recipients.forEach((emp) => {
      const msg: WhatsAppMessage = {
        id: `w-${Date.now()}-${emp.id}`,
        type: "reminder",
        recipient: emp.name,
        recipientRole: emp.role,
        message: newMessage,
        status: "sent",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        businessId: emp.businessId,
      };
      addWhatsAppMessage(msg);
      if (recipients.length === 1) setPreview(msg);
    });

    setNewMessage("");
    setIsComposing(false);
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">WhatsApp Automation</h2>
          <p className="text-sm text-muted mt-0.5">Automated reports and alerts sent via WhatsApp Business API</p>
        </div>
        {(currentRole === "owner" || currentRole === "gm" || currentRole === "manager") && (
          <button 
            onClick={() => { setIsComposing(true); setPreview(null); }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={16} />
            New Broadcast
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Message timeline */}
        <div className="lg:col-span-2 space-y-3">
          <div className="text-sm font-semibold text-slate-800">Message Log</div>
          {whatsappMessages.map((msg) => {
            const typeInfo = TYPE_LABELS[msg.type];
            return (
              <div
                key={msg.id}
                onClick={() => setPreview(msg)}
                className={cn(
                  "card p-4 cursor-pointer hover:shadow-elevated transition-all",
                  preview?.id === msg.id && "ring-2 ring-green-500 ring-offset-1"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <MessageCircle size={16} className="text-green-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-800">{msg.recipient}</span>
                        <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full", typeInfo.bg, typeInfo.color)}>
                          {typeInfo.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted mt-0.5">
                        <span>{msg.recipientRole}</span>
                        {/* If we have a matching employee, show phone */}
                        {(() => {
                          const emp = EMPLOYEES.find(e => e.name === msg.recipient);
                          if (emp?.phone) {
                            return (
                              <>
                                <span>•</span>
                                <span className="font-mono text-[10px]">{emp.phone}</span>
                              </>
                            );
                          }
                          return null;
                        })()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted flex-shrink-0">
                    {STATUS_ICON[msg.status]}
                    <span>{msg.time}</span>
                  </div>
                </div>
                <p className="text-xs text-muted mt-2 line-clamp-1 ml-12">
                  {msg.message.replace(/\*/g, "").split("\n")[0]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          {/* Composer / Phone preview */}
          {isComposing ? (
            <div className="card p-4 space-y-4 shadow-elevated border-blue-100">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <MessageCircle size={16} className="text-green-600" />
                <h3 className="font-semibold text-slate-800 text-sm">New Automated Broadcast</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Recipients</label>
                  <select 
                    value={selectedRecipient} 
                    onChange={(e) => setSelectedRecipient(e.target.value)}
                    className="w-full input text-sm py-2"
                  >
                    <option value="all">All Staff / Managers (Broadcast to all numbers)</option>
                    {EMPLOYEES.map(e => <option key={e.id} value={e.id}>{e.name} • {e.phone} ({e.businessName})</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Message Content</label>
                  <textarea 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Enter your WhatsApp message..."
                    className="w-full input text-sm min-h-32 resize-none leading-relaxed p-3"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button onClick={handleSend} disabled={!newMessage.trim()} className="btn-primary flex items-center justify-center gap-2 flex-1 py-2 shadow-md">
                    <Send size={14} className="mb-0.5" />
                    Send Broadcast
                  </button>
                  <button onClick={() => setIsComposing(false)} className="btn-ghost px-4 py-2">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ) : preview ? (
            <div className="bg-slate-800 rounded-3xl p-3 shadow-modal">
              <div className="bg-[#075E54] rounded-t-2xl px-3 py-2.5 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-green-400 flex items-center justify-center">
                  <MessageCircle size={13} className="text-white" />
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">BusinessSphere Bot</div>
                  <div className="text-green-200 text-[10px]">Online</div>
                </div>
              </div>
              <div
                className="rounded-b-2xl p-3 min-h-48 overflow-y-auto"
                style={{ background: "#ECE5DD" }}
              >
                <div className="flex justify-start">
                  <div className="bg-white rounded-xl rounded-tl-sm shadow-sm px-3 py-2.5 max-w-[85%]">
                    <p className="text-[11px] leading-relaxed text-slate-800 whitespace-pre-line">
                      {preview.message.replace(/\*/g, "")}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-1.5">
                      <span className="text-[9px] text-slate-400">{preview.time}</span>
                      {STATUS_ICON[preview.status]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Automation rules */}
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={14} className="text-amber-500" />
              <div className="text-sm font-semibold text-slate-800">Automation Rules</div>
            </div>
            <div className="space-y-2.5">
              {AUTOMATION_RULES.map((r) => (
                <div key={r.id} className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-slate-700 truncate">{r.name}</div>
                    <div className="text-[10px] text-muted mt-0.5">{r.trigger}</div>
                    <div className="text-[10px] text-muted">Last: {r.lastSent}</div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] text-emerald-600 font-medium">Active</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

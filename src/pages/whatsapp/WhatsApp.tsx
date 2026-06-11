import React, { useState, useMemo } from "react";
import { MessageSquare, CheckCheck, Check, Search, Plus, Filter, Paperclip, Mic, Smile, MoreVertical, Send } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";
import type { WhatsAppMessage } from "../../types";

const TYPE_LABELS: Record<WhatsAppMessage["type"], { label: string; color: string; bg: string }> = {
  collection_reminder: { label: "Collection Reminder", color: "text-emerald-700", bg: "bg-emerald-50" },
  rent_reminder: { label: "Rent Reminder", color: "text-emerald-700", bg: "bg-emerald-50" },
  target_reminder: { label: "Target Reminder", color: "text-blue-700", bg: "bg-blue-50" },
  escalation: { label: "Escalation Notice", color: "text-red-700", bg: "bg-red-50" },
  daily_summary: { label: "Daily Summary", color: "text-violet-700", bg: "bg-violet-50" },
  monthly_summary: { label: "Monthly Summary", color: "text-indigo-700", bg: "bg-indigo-50" },
};

export default function WhatsApp() {
  const { whatsappMessages } = useAppStore();
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "collections">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(whatsappMessages[0]?.id || null);
  const [replyText, setReplyText] = useState("");

  const stats = {
    sent: whatsappMessages.filter((m) => m.status === "sent").length,
    delivered: whatsappMessages.filter((m) => m.status === "delivered" || m.status === "read").length,
    failed: whatsappMessages.filter((m) => m.status === "failed").length,
  };

  const filteredMessages = useMemo(() => {
    return whatsappMessages.filter((m) => {
      if (activeTab === "unread" && m.status !== "delivered") return false;
      if (activeTab === "collections" && m.type !== "collection_reminder") return false;
      if (searchQuery && !m.recipient.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [whatsappMessages, activeTab, searchQuery]);

  const activeMessage = whatsappMessages.find((m) => m.id === selectedMessageId);

  return (
    <div className="flex flex-col h-full bg-white animate-fade-in">
      {/* Top Header / Stats Bar */}
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-3 bg-white z-10 shadow-sm">
        <div className="flex items-center gap-6 text-slate-500">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest">Sent</span>
              <span className="text-lg font-extrabold text-emerald-600 leading-none">{stats.sent + stats.delivered}</span>
            </div>
            <div className="flex flex-col items-center border-l border-slate-200 pl-4">
              <span className="text-[10px] font-bold uppercase tracking-widest">Delivered</span>
              <span className="text-lg font-extrabold text-emerald-600 leading-none">{stats.delivered}</span>
            </div>
            <div className="flex flex-col items-center border-l border-slate-200 pl-4">
              <span className="text-[10px] font-bold uppercase tracking-widest">Failed</span>
              <span className="text-lg font-extrabold text-red-600 leading-none">{stats.failed}</span>
            </div>
          </div>
        </div>
        <button className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-sm font-bold transition-colors shadow-sm">
          <Plus size={16} /> New Message
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar (Conversations List) */}
        <div className="w-[380px] flex flex-col border-r border-slate-200 bg-white">
          <div className="p-3 border-b border-slate-200">
            <div className="relative flex items-center">
              <Search className="absolute left-3 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-10 py-2 bg-slate-100 border-transparent rounded-lg text-sm focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              />
              <button className="absolute right-3 text-slate-400 hover:text-slate-600"><Filter size={16} /></button>
            </div>
            
            <div className="flex items-center mt-3 border-b border-slate-200">
              {[
                { id: "all", label: "All" },
                { id: "unread", label: "Unread" },
                { id: "collections", label: "Collections" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "px-4 py-2 text-sm font-bold border-b-2 transition-colors",
                    activeTab === tab.id ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-500 hover:text-slate-700"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredMessages.map((m) => {
              const tl = TYPE_LABELS[m.type];
              const isSelected = selectedMessageId === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMessageId(m.id)}
                  className={cn(
                    "w-full flex items-start gap-3 p-4 border-b border-slate-100 transition-colors text-left hover:bg-slate-50",
                    isSelected && "bg-emerald-50/50"
                  )}
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png" alt="WA" className="w-7 h-7 object-contain opacity-80" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-bold text-slate-800 truncate">{m.recipient}</span>
                      <span className="text-xs text-slate-500 flex-shrink-0">{m.time}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded", tl.bg, tl.color)}>{tl.label}</span>
                      {m.status === "delivered" || m.status === "read" ? <CheckCheck size={14} className={m.status === "read" ? "text-blue-500" : "text-slate-400"} /> : <Check size={14} className="text-slate-400" />}
                    </div>
                    <p className="text-sm text-slate-500 truncate">{m.message.split("\n")[0]}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Area (Chat View) */}
        {activeMessage ? (
          <div className="flex-1 flex flex-col bg-[#EFEAE2]" style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundRepeat: 'repeat', backgroundSize: '400px' }}>
            
            {/* Chat Header */}
            <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shadow-sm z-10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png" alt="WA" className="w-6 h-6 object-contain opacity-80" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{activeMessage.recipient}</h3>
                  <p className="text-xs text-slate-500">{activeMessage.recipientRole} · {activeMessage.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={cn("text-xs font-bold px-2.5 py-1 rounded-full", TYPE_LABELS[activeMessage.type].bg, TYPE_LABELS[activeMessage.type].color)}>
                  {TYPE_LABELS[activeMessage.type].label}
                </span>
                <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={20} /></button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col">
              <div className="flex justify-center mb-6">
                <span className="bg-white/90 text-slate-600 text-xs font-bold px-3 py-1 rounded-lg shadow-sm backdrop-blur-sm">Today</span>
              </div>
              
              <div className="flex justify-end mb-4 group relative w-full max-w-2xl self-end">
                <div className="bg-[#D9FDD3] rounded-lg rounded-tr-none p-3 shadow-sm relative w-full">
                  <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">{activeMessage.message}</p>
                  <div className="flex items-center justify-end gap-1 mt-2">
                    <span className="text-[10px] text-slate-500 font-medium">{activeMessage.time}</span>
                    {activeMessage.status === "delivered" || activeMessage.status === "read" ? <CheckCheck size={14} className={activeMessage.status === "read" ? "text-blue-500" : "text-slate-400"} /> : <Check size={14} className="text-slate-400" />}
                  </div>
                  {/* Decorative tail */}
                  <div className="absolute top-0 right-[-8px] w-0 h-0 border-[10px] border-transparent border-t-[#D9FDD3] border-l-[#D9FDD3]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}></div>
                </div>
              </div>

              {activeMessage.status === "delivered" && (
                <div className="self-end mr-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm text-xs text-slate-500 font-semibold flex items-center gap-1.5">
                  <CheckCheck size={14} className="text-slate-400" /> Delivered {activeMessage.time}
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-[#F0F2F5] border-t border-slate-200 flex items-center gap-4">
              <button className="text-slate-500 hover:text-slate-700 p-2"><Smile size={24} /></button>
              <button className="text-slate-500 hover:text-slate-700 p-2"><Paperclip size={24} /></button>
              <input
                type="text"
                placeholder="Type a message"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="flex-1 bg-white border-transparent rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 shadow-sm"
              />
              <button className="text-slate-500 hover:text-emerald-600 p-2 transition-colors">
                {replyText.trim() ? <Send size={24} className="text-emerald-600" /> : <Mic size={24} />}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-[#F0F2F5] text-center px-6">
            <div className="w-32 h-32 mb-6 opacity-20">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png" alt="WA" className="w-full h-full object-contain grayscale" />
            </div>
            <h2 className="text-2xl font-light text-slate-600 mb-2">WhatsApp Web for Business</h2>
            <p className="text-sm text-slate-500 max-w-md">Send and receive messages directly from your CRM. Select a conversation to start messaging.</p>
          </div>
        )}
      </div>
    </div>
  );
}

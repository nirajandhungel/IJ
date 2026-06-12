import React, { useState, useMemo, useRef, useEffect } from "react";
import { Plus, X, Send, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";
import type { Task, TaskMessage } from "../../types";
import { BUSINESSES } from "../../data/mockData";
import { ROLE_PROFILES } from "../../config/roles";

// ── Styles ────────────────────────────────────────────────────────
const PRIORITY_BADGE: Record<string, string> = {
  low:      "bg-slate-100 text-slate-600 border-slate-200",
  medium:   "bg-amber-50 text-amber-700 border-amber-200",
  high:     "bg-red-50 text-red-600 border-red-200",
  critical: "bg-red-100 text-red-800 border-red-300",
};
const STATUS_BADGE: Record<string, string> = {
  pending:    "bg-slate-100 text-slate-500 border-slate-200",
  inprogress: "bg-blue-50 text-blue-700 border-blue-200",
  escalated:  "bg-red-50 text-red-700 border-red-200",
  completed:  "bg-emerald-50 text-emerald-700 border-emerald-200",
};
const STATUS_LABEL: Record<string, string> = {
  pending: "PENDING", inprogress: "IN PROGRESS", escalated: "ESCALATED", completed: "COMPLETED",
};

const PAGE_SIZE = 6;

// ── Helpers ───────────────────────────────────────────────────────
function Avatar({ name, mine }: { name: string; mine: boolean }) {
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0",
      mine ? "bg-[#000080] text-white" : "bg-slate-200 text-slate-600")}>
      {initials}
    </div>
  );
}

function Badge({ text, cls }: { text: string; cls: string }) {
  return <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wide", cls)}>{text}</span>;
}

// ── Main Component ────────────────────────────────────────────────
export default function Tasks({ businessId, embedded }: { businessId?: string; embedded?: boolean }) {
  const { tasks, addTask, taskMessages, addTaskMessage, currentRole, currentUser, updateTaskStatus } = useAppStore();

  // Filters
  const [statusFilter, setStatusFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedBiz, setSelectedBiz] = useState(businessId || "all");
  const [page, setPage] = useState(1);

  // Selection & messaging
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Create-task form
  const [nTitle, setNTitle] = useState("");
  const [nDesc, setNDesc] = useState("");
  const [nBiz, setNBiz] = useState(businessId || BUSINESSES[0].id);
  const [nAssignee, setNAssignee] = useState(currentUser.userId);
  const [nDue, setNDue] = useState(new Date().toISOString().slice(0, 10));
  const [nPriority, setNPriority] = useState<Task["priority"]>("medium");

  const msgEndRef = useRef<HTMLDivElement>(null);

  const canManage = currentRole === "owner" || currentRole === "gm" || currentRole === "manager";
  const visibleBiz = currentRole === "manager" ? BUSINESSES.filter(b => b.id === currentUser.businessId) : BUSINESSES;
  const assignableProfiles = ROLE_PROFILES.filter(p => {
    if (currentRole === "owner" || currentRole === "gm") return true;
    if (currentRole === "manager") return p.businessId === currentUser.businessId;
    return p.userId === currentUser.userId;
  });

  // Filter pipeline
  const filtered = useMemo(() => {
    let list = businessId ? tasks.filter(t => t.businessId === businessId) : tasks;
    if (currentRole === "salesperson" || currentRole === "staff")
      list = list.filter(t => t.assigneeId === currentUser.userId);
    else if (currentRole === "manager")
      list = list.filter(t => t.businessId === currentUser.businessId);
    if (selectedBiz !== "all") list = list.filter(t => t.businessId === selectedBiz);
    if (statusFilter !== "all") list = list.filter(t => t.status === statusFilter);
    if (fromDate) list = list.filter(t => t.dueDate >= fromDate);
    if (toDate)   list = list.filter(t => t.dueDate <= toDate);
    return list;
  }, [tasks, businessId, selectedBiz, statusFilter, fromDate, toDate, currentRole, currentUser]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Reset page when filters change
  useEffect(() => setPage(1), [statusFilter, fromDate, toDate, selectedBiz]);

  // Auto-select first task
  const activeId = selectedId || paginated[0]?.id || null;
  const activeTask = tasks.find(t => t.id === activeId);
  const messages = taskMessages.filter(m => m.taskId === activeId).sort((a, b) => a.timestamp.localeCompare(b.timestamp));

  // Group messages by date
  const groupedMsgs = useMemo(() => {
    const groups: { date: string; msgs: TaskMessage[] }[] = [];
    for (const m of messages) {
      const d = m.timestamp.slice(0, 10);
      const last = groups[groups.length - 1];
      if (last && last.date === d) last.msgs.push(m);
      else groups.push({ date: d, msgs: [m] });
    }
    return groups;
  }, [messages]);

  useEffect(() => { msgEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages.length]);

  const handleSend = () => {
    if (!newMessage.trim() || !activeId) return;
    addTaskMessage({
      id: `tm-${Date.now()}`, taskId: activeId,
      senderId: currentUser.userId, senderName: currentUser.name,
      senderRole: currentRole, message: newMessage.trim(),
      timestamp: new Date().toISOString(), read: true,
    });
    setNewMessage("");
  };

  const handleCreate = () => {
    if (!nTitle.trim()) return;
    const biz = BUSINESSES.find(b => b.id === nBiz)!;
    const assignee = ROLE_PROFILES.find(p => p.userId === nAssignee) || currentUser;
    addTask({
      id: `t-${Date.now()}`, title: nTitle.trim(), description: nDesc.trim(),
      type: "general", status: "pending", priority: nPriority,
      assigneeId: assignee.userId, assigneeName: assignee.name,
      businessId: biz.id, businessName: biz.name, businessType: biz.type,
      dueDate: nDue, createdAt: new Date().toISOString().slice(0, 10),
    });
    setNTitle(""); setNDesc(""); setIsCreateOpen(false);
  };

  const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className={cn("flex flex-col bg-slate-50 min-h-full", embedded ? "" : "p-6")}>

      {/* ── Page Header ── */}
      {!embedded && (
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Task Management</h2>
            <p className="text-xs text-slate-400 mt-0.5">{filtered.length} task{filtered.length !== 1 ? "s" : ""} found</p>
          </div>
        </div>
      )}

      {/* ── Filter Bar ── */}
      <div className="flex flex-wrap items-center gap-3 mb-4 bg-white border border-slate-200 rounded-lg px-4 py-2.5">
        {/* Status filter */}
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="text-xs font-medium border border-slate-200 rounded px-2 py-1.5 text-slate-700 bg-white outline-none">
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="inprogress">In Progress</option>
          <option value="escalated">Escalated</option>
          <option value="completed">Completed</option>
        </select>

        {/* Business filter (global task view only) */}
        {!businessId && currentRole !== "manager" && (
          <select value={selectedBiz} onChange={e => setSelectedBiz(e.target.value)}
            className="text-xs font-medium border border-slate-200 rounded px-2 py-1.5 text-slate-700 bg-white outline-none">
            <option value="all">All Businesses</option>
            {visibleBiz.map(b => <option key={b.id} value={b.id}>{b.name.split(" ")[0]}</option>)}
          </select>
        )}

        {/* Date range */}
        <div className="flex items-center gap-2 border-l border-slate-200 pl-3 ml-1">
          <Calendar size={13} className="text-slate-400" />
          <span className="text-xs text-slate-400">From</span>
          <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)}
            className="text-xs border border-slate-200 rounded px-2 py-1.5 text-slate-700 bg-white outline-none" />
          <span className="text-xs text-slate-400">To</span>
          <input type="date" value={toDate} onChange={e => setToDate(e.target.value)}
            className="text-xs border border-slate-200 rounded px-2 py-1.5 text-slate-700 bg-white outline-none" />
          {(fromDate || toDate) && (
            <button onClick={() => { setFromDate(""); setToDate(""); }}
              className="text-slate-400 hover:text-slate-600"><X size={13} /></button>
          )}
        </div>
      </div>

      {/* ── Split Pane ── */}
      <div className="flex gap-4 flex-1" style={{ height: embedded ? "560px" : "calc(100vh - 220px)", minHeight: "520px" }}>

        {/* ── Left: Task List ── */}
        <div className="w-[360px] flex-shrink-0 bg-white border border-slate-200 rounded-lg flex flex-col overflow-hidden">
          {/* List header */}
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-800">Tasks</div>
              <div className="text-[10px] text-slate-400">{filtered.length} tasks found</div>
            </div>
            {canManage && (
              <button onClick={() => setIsCreateOpen(true)}
                className="flex items-center gap-1.5 bg-[#000080] text-white text-xs font-semibold px-3 py-1.5 rounded hover:bg-blue-900 transition-colors">
                <Plus size={13} /> New Task
              </button>
            )}
          </div>

          {/* Task list */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {paginated.length === 0 ? (
              <div className="flex items-center justify-center h-full text-xs text-slate-400">No tasks match filters</div>
            ) : paginated.map(t => {
              const isActive = t.id === activeId;
              const unread = taskMessages.filter(m => m.taskId === t.id && !m.read && m.senderId !== currentUser.userId).length;
              const msgCount = taskMessages.filter(m => m.taskId === t.id).length;
              return (
                <div key={t.id} onClick={() => setSelectedId(t.id)}
                  className={cn("px-4 py-4 cursor-pointer transition-colors",
                    isActive ? "bg-slate-50 border-l-2 border-l-[#000080]" : "border-l-2 border-l-transparent hover:bg-slate-50/60")}>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-800 leading-snug">{t.title}</div>
                      {t.description && (
                        <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{t.description}</div>
                      )}
                    </div>
                    {unread > 0 && (
                      <span className="w-4 h-4 bg-[#000080] text-white text-[9px] font-bold rounded-full flex items-center justify-center flex-shrink-0">
                        {unread}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1.5">
                      <Badge text={t.priority} cls={PRIORITY_BADGE[t.priority]} />
                      <Badge text={STATUS_LABEL[t.status]} cls={STATUS_BADGE[t.status]} />
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-2">
                      {msgCount > 0 && <span>{msgCount} msg</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400">
                    <span>Due {t.dueDate}</span>
                    <span>{t.assigneeName}</span>
                    {!businessId && selectedBiz === "all" && <span className="font-medium text-slate-500">{t.businessName.split(" ")[0]}</span>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="px-4 py-2.5 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
            <span className="text-[10px] text-slate-400">
              Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="w-6 h-6 rounded border border-slate-200 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-colors">
                <ChevronLeft size={12} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, page - 2), page + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={cn("w-6 h-6 rounded border text-[10px] font-semibold transition-colors",
                    p === page ? "bg-[#000080] text-white border-[#000080]" : "border-slate-200 text-slate-600 hover:bg-white")}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="w-6 h-6 rounded border border-slate-200 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-colors">
                <ChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Right: Task Detail + Messages ── */}
        <div className="flex-1 bg-white border border-slate-200 rounded-lg flex flex-col overflow-hidden">
          {activeTask ? (
            <>
              {/* Task header */}
              <div className="px-6 py-4 border-b border-slate-100">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="text-sm font-bold text-slate-900">{activeTask.title}</h3>
                      <Badge text={activeTask.priority.toUpperCase()} cls={PRIORITY_BADGE[activeTask.priority]} />
                    </div>
                    {activeTask.description && (
                      <p className="text-xs text-slate-500 mb-2">{activeTask.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-[11px] text-slate-400">
                      <span>Due: <span className="font-semibold text-slate-700">{activeTask.dueDate}</span></span>
                      <span>Assignee: <span className="font-semibold text-slate-700">{activeTask.assigneeName}</span></span>
                      <span>Created: <span className="font-semibold text-slate-700">{activeTask.createdAt}</span></span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {canManage && (
                      <select value={activeTask.status}
                        onChange={e => updateTaskStatus(activeTask.id, e.target.value as Task["status"])}
                        className={cn("text-[10px] font-bold px-2 py-1 rounded border outline-none cursor-pointer", STATUS_BADGE[activeTask.status])}>
                        <option value="pending">PENDING</option>
                        <option value="inprogress">IN PROGRESS</option>
                        <option value="escalated">ESCALATED</option>
                        <option value="completed">COMPLETED</option>
                      </select>
                    )}
                  </div>
                </div>
              </div>

              {/* Message thread */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-1 bg-slate-50/30">
                {messages.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-xs text-slate-400">No messages yet — start the conversation</div>
                ) : groupedMsgs.map(group => (
                  <div key={group.date}>
                    {/* Date separator */}
                    <div className="flex items-center gap-3 my-4">
                      <div className="flex-1 h-px bg-slate-200" />
                      <span className="text-[10px] text-slate-400 font-medium">{fmtDate(group.date)}</span>
                      <div className="flex-1 h-px bg-slate-200" />
                    </div>
                    <div className="space-y-3">
                      {group.msgs.map(msg => {
                        const isMe = msg.senderId === currentUser.userId;
                        return (
                          <div key={msg.id} className={cn("flex gap-3", isMe ? "flex-row-reverse" : "flex-row")}>
                            <Avatar name={msg.senderName} mine={isMe} />
                            <div className={cn("max-w-[65%] flex flex-col", isMe ? "items-end" : "items-start")}>
                              <div className={cn("flex items-center gap-2 mb-1", isMe ? "flex-row-reverse" : "")}>
                                <span className="text-[11px] font-semibold text-slate-600">{msg.senderName}</span>
                                <span className="text-[10px] text-slate-400">{fmtTime(msg.timestamp)}</span>
                              </div>
                              <div className={cn("px-3.5 py-2.5 rounded-xl text-xs text-slate-800 leading-relaxed",
                                isMe ? "bg-slate-200 rounded-tr-sm" : "bg-white border border-slate-200 rounded-tl-sm shadow-sm")}>
                                {msg.message}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <div ref={msgEndRef} />
              </div>

              {/* Message input */}
              <div className="px-6 py-3 border-t border-slate-100 bg-white">
                <div className="flex items-center gap-3">
                  <input
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSend())}
                    placeholder="Type a message... (Press Enter to send)"
                    className="flex-1 text-xs border border-slate-200 rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:border-slate-400 text-slate-800 placeholder:text-slate-400"
                  />
                  <button onClick={handleSend} disabled={!newMessage.trim()}
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#000080] hover:bg-blue-900 text-white rounded-lg text-xs font-semibold disabled:opacity-40 transition-colors">
                    <Send size={13} /> Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-2">
              <div className="text-sm">Select a task to view details</div>
            </div>
          )}
        </div>
      </div>

      {/* ── Create Task Modal ── */}
      {isCreateOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl overflow-hidden">
            <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Create New Task</h3>
              <button onClick={() => setIsCreateOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Title</label>
                <input value={nTitle} onChange={e => setNTitle(e.target.value)} placeholder="Task title..."
                  autoFocus className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 bg-slate-50 focus:outline-none focus:border-slate-400" />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Description</label>
                <textarea value={nDesc} onChange={e => setNDesc(e.target.value)} placeholder="Details..." rows={3}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 bg-slate-50 focus:outline-none focus:border-slate-400 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {!businessId && (
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Business</label>
                    <select value={nBiz} onChange={e => setNBiz(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-slate-50 focus:outline-none">
                      {BUSINESSES.map(b => <option key={b.id} value={b.id}>{b.name.split(" ")[0]}</option>)}
                    </select>
                  </div>
                )}
                <div className={businessId ? "col-span-2" : ""}>
                  <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Assign To</label>
                  <select value={nAssignee} onChange={e => setNAssignee(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-slate-50 focus:outline-none">
                    {assignableProfiles.map(p => <option key={p.userId} value={p.userId}>{p.name} ({p.title})</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Due Date</label>
                  <input type="date" value={nDue} onChange={e => setNDue(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-slate-50 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Priority</label>
                  <select value={nPriority} onChange={e => setNPriority(e.target.value as Task["priority"])}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-slate-50 focus:outline-none">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="px-5 py-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <button onClick={() => setIsCreateOpen(false)} className="text-sm text-slate-500 hover:text-slate-700 font-medium px-4 py-2">Cancel</button>
              <button onClick={handleCreate} disabled={!nTitle.trim()}
                className="bg-[#000080] hover:bg-blue-900 disabled:opacity-40 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors">
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

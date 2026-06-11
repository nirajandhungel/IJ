import React, { useState, useMemo } from "react";
import { Plus, Filter, X, LayoutList, KanbanSquare } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";
import type { Task, TaskMessage } from "../../types";
import { BUSINESSES } from "../../data/mockData";
import { ROLE_PROFILES } from "../../config/roles";

const PRIORITY_STYLE: Record<string, string> = {
  low: "text-slate-600 border-slate-200",
  medium: "text-amber-700 border-amber-200",
  high: "text-red-600 border-red-200",
  critical: "text-red-800 border-red-300 font-bold",
};

const STATUS_STYLE: Record<string, string> = {
  pending: "text-slate-500 border-slate-200",
  inprogress: "text-blue-700 border-blue-200",
  escalated: "text-red-700 border-red-200",
  completed: "text-emerald-700 border-emerald-200",
};

const STATUS_LABEL: Record<string, string> = {
  pending: "PENDING",
  inprogress: "IN PROGRESS",
  escalated: "ESCALATED",
  completed: "COMPLETED",
};

export default function Tasks({ businessId, embedded }: { businessId?: string; embedded?: boolean }) {
  const { tasks, addTask, taskMessages, addTaskMessage, currentRole, currentUser } = useAppStore();
  
  // Top Filter State
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "completed">("active");
  const [dateFilter, setDateFilter] = useState<"all" | "created_today" | "due_soon" | "custom">("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedBiz, setSelectedBiz] = useState<string>(businessId || "all");
  
  // Left Sidebar Filter
  const [sidebarStatusFilter, setSidebarStatusFilter] = useState("all");

  const [selected, setSelected] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Create Task Form State
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newBiz, setNewBiz] = useState(businessId || BUSINESSES[0].id);
  const [newAssignee, setNewAssignee] = useState(currentUser.userId);
  const [newDueDate, setNewDueDate] = useState(new Date().toISOString().slice(0, 10));
  const [newPriority, setNewPriority] = useState<Task["priority"]>("medium");

  const canManageTasks = currentRole === "owner" || currentRole === "gm" || currentRole === "manager";
  
  const visibleBusinesses = currentRole === "manager" 
    ? BUSINESSES.filter(b => b.id === currentUser.businessId) 
    : BUSINESSES;

  const assignableProfiles = ROLE_PROFILES.filter(p => {
    if (currentRole === "owner" || currentRole === "gm") return true;
    if (currentRole === "manager") return p.businessId === currentUser.businessId;
    return p.userId === currentUser.userId;
  });

  const bizTasks = selectedBiz === "all" ? tasks : tasks.filter(t => t.businessId === selectedBiz);

  const roleFilteredTasks = currentRole === "salesperson" || currentRole === "staff"
    ? bizTasks.filter((t) => t.assigneeId === currentUser.userId)
    : currentRole === "manager"
    ? bizTasks.filter((t) => t.businessId === currentUser.businessId)
    : bizTasks;

  const filteredTasks = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const in15Days = new Date();
    in15Days.setDate(in15Days.getDate() + 15);
    const limitDate = in15Days.toISOString().slice(0, 10);

    return roleFilteredTasks.filter(t => {
      // Top Filter logic
      let sMatch = true;
      if (statusFilter === "active") sMatch = t.status !== "completed";
      if (statusFilter === "completed") sMatch = t.status === "completed";

      let dMatch = true;
      if (dateFilter === "created_today") dMatch = t.createdAt === today;
      if (dateFilter === "due_soon") dMatch = t.dueDate <= limitDate;
      if (dateFilter === "custom") {
        if (fromDate) dMatch = dMatch && t.dueDate >= fromDate;
        if (toDate) dMatch = dMatch && t.dueDate <= toDate;
      }

      // Sidebar filter logic
      let sidebarMatch = true;
      if (sidebarStatusFilter !== "all") {
        sidebarMatch = t.status === sidebarStatusFilter;
      }

      return sMatch && dMatch && sidebarMatch;
    });
  }, [roleFilteredTasks, statusFilter, dateFilter, fromDate, toDate, sidebarStatusFilter]);

  // Use the first filtered task if nothing is selected
  const selectedTask = tasks.find(t => t.id === (selected || filteredTasks[0]?.id));
  const activeTaskId = selectedTask?.id;

  const activeMessages = taskMessages
    .filter(m => m.taskId === activeTaskId)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));

  const handleSend = () => {
    if (!newMessage.trim() || !activeTaskId) return;
    addTaskMessage({
      id: `tm-${Date.now()}`,
      taskId: activeTaskId,
      senderId: currentUser.userId,
      senderName: currentUser.name,
      senderRole: currentRole,
      message: newMessage.trim(),
      timestamp: new Date().toISOString(),
      read: true,
    });
    setNewMessage("");
  };

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    const biz = BUSINESSES.find((b) => b.id === newBiz)!;
    const assignee = ROLE_PROFILES.find(p => p.userId === newAssignee) || currentUser;
    
    addTask({
      id: `t-${Date.now()}`, 
      title: newTitle.trim(), 
      description: newDesc.trim(),
      type: "general", 
      status: "pending", 
      priority: newPriority,
      assigneeId: assignee.userId, 
      assigneeName: assignee.name,
      businessId: biz.id, 
      businessName: biz.name, 
      businessType: biz.type,
      dueDate: newDueDate, 
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setNewTitle(""); 
    setNewDesc("");
    setIsCreateOpen(false);
  };

  return (
    <div className={cn("animate-fade-in flex-1 bg-[#F4F5F7] min-h-full flex flex-col", embedded ? "p-0" : "p-8")}>
      {/* Top Header from Image 1 */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Task Management</h2>
          <p className="text-sm text-slate-500 mt-1">Manage, assign and track business operations</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {!businessId && (
            <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm overflow-x-auto">
              {currentRole !== "manager" && currentRole !== "staff" && currentRole !== "salesperson" && (
                <button
                  onClick={() => setSelectedBiz("all")}
                  className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", selectedBiz === "all" ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-700")}
                >
                  All
                </button>
              )}
              {visibleBusinesses.map(b => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBiz(b.id)}
                  className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", selectedBiz === b.id ? "bg-slate-100 text-slate-800" : "text-slate-500 hover:text-slate-700")}
                >
                  {b.name.split(" ")[0]}
                </button>
              ))}
            </div>
          )}

          <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm">
            <button className="p-1.5 rounded-md transition-colors text-slate-400 hover:text-slate-600"><KanbanSquare size={18} /></button>
            <button className="p-1.5 rounded-md transition-colors bg-slate-100 text-[#000080]"><LayoutList size={18} /></button>
          </div>
          
          {canManageTasks && (
            <button onClick={() => setIsCreateOpen(true)} className="flex items-center gap-2 bg-[#000080] hover:bg-blue-900 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm shadow-sm">
              <Plus size={16} /> Create Task
            </button>
          )}
        </div>
      </div>

      {/* Top Filter Bar from Image 1 */}
      <div className="flex flex-wrap items-center gap-3 mb-4 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 text-slate-500">
          <Filter size={16} />
          <span className="text-sm font-semibold">Filter:</span>
        </div>
        
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 outline-none focus:ring-1 focus:ring-[#000080]"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active Only</option>
          <option value="completed">Completed Only</option>
        </select>

        <select 
          value={dateFilter} 
          onChange={(e) => setDateFilter(e.target.value as any)}
          className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 outline-none focus:ring-1 focus:ring-[#000080]"
        >
          <option value="all">Any Date</option>
          <option value="created_today">Created Today</option>
          <option value="due_soon">Due in &lt; 15 days</option>
          <option value="custom">Custom Due Date</option>
        </select>

        {dateFilter === "custom" && (
          <div className="flex items-center gap-2 animate-fade-in border-l border-slate-200 pl-3 ml-1">
            <span className="text-xs text-slate-500 font-medium">From</span>
            <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 outline-none focus:ring-1 focus:ring-[#000080]" />
            <span className="text-xs text-slate-500 font-medium">To</span>
            <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 outline-none focus:ring-1 focus:ring-[#000080]" />
          </div>
        )}
      </div>

      {/* Main Split Pane exactly like Image 2 */}
      <div className="flex gap-4 h-[600px]">
        {/* Left: Task List Sidebar */}
        <div className="w-[320px] flex-shrink-0 bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="px-3 py-3 border-b border-slate-100">
            <select value={sidebarStatusFilter} onChange={e => setSidebarStatusFilter(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg px-2 py-1.5 bg-white text-slate-700 focus:outline-none">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="inprogress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredTasks.map(t => {
              const isActive = activeTaskId === t.id;
              const unread = taskMessages.filter(m => m.taskId === t.id && !m.read && m.senderId !== currentUser.userId).length;
              const msgCount = taskMessages.filter(m => m.taskId === t.id).length;
              
              return (
                <div key={t.id} onClick={() => setSelected(t.id)}
                  className={cn("p-4 cursor-pointer hover:bg-slate-50 transition-colors",
                    isActive ? "bg-blue-50/30 border-l-4 border-l-[#000080]" : "border-l-4 border-l-transparent")}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-slate-800">{t.title} {!businessId && selectedBiz === "all" && `— ${t.businessName}`}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5 font-medium">· Due {t.dueDate}</div>
                    </div>
                    {unread > 0 && (
                      <span className="w-5 h-5 bg-[#000080] text-white text-[10px] font-bold rounded-full flex items-center justify-center flex-shrink-0">
                        {unread}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex gap-2">
                      <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider", PRIORITY_STYLE[t.priority])}>{t.priority}</span>
                      <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider", STATUS_STYLE[t.status])}>{STATUS_LABEL[t.status]}</span>
                    </div>
                    {msgCount > 0 && <span className="text-[11px] font-medium text-slate-300">{msgCount} msg</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Task Chat Pane exactly like Image 2 */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden">
          {selectedTask ? (
            <>
              {/* Chat Header */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between bg-white">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{selectedTask.title} {!businessId && selectedBiz === "all" && `— ${selectedTask.businessName}`}</h3>
                  {selectedTask.description && <p className="text-sm text-slate-500 mt-1">{selectedTask.description}</p>}
                  <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                    <span>To: <span className="font-semibold text-slate-600">{selectedTask.assigneeName}</span></span>
                    <span>By: <span className="font-semibold text-slate-600">{selectedTask.assigneeName}</span></span> {/* In mock, assigner isn't explicitly stored everywhere, just default to assignee name for now or owner */}
                    <span>Due: <span className="font-semibold text-slate-800">{selectedTask.dueDate}</span></span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider", PRIORITY_STYLE[selectedTask.priority])}>{selectedTask.priority}</span>
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider", STATUS_STYLE[selectedTask.status])}>{STATUS_LABEL[selectedTask.status]}</span>
                </div>
              </div>

              {/* Chat Thread */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 bg-white">
                {activeMessages.map(msg => {
                  const isMe = msg.senderId === currentUser.userId;
                  return (
                    <div key={msg.id} className={cn("flex gap-3", isMe ? "flex-row-reverse" : "flex-row")}>
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 mt-1",
                        isMe ? "bg-[#000080] text-white" : "bg-slate-200 text-slate-600")}>
                        {msg.senderName.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div className={cn("max-w-[70%] flex flex-col", isMe ? "items-end" : "items-start")}>
                        <div className="flex items-center gap-2 mb-1">
                          {isMe ? (
                            <>
                              <span className="text-[10px] text-slate-300">{new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                              <span className="text-[11px] font-medium text-slate-400">{msg.senderName}</span>
                            </>
                          ) : (
                            <>
                              <span className="text-[11px] font-medium text-slate-400">{msg.senderName}</span>
                              <span className="text-[10px] text-slate-300">{new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                            </>
                          )}
                        </div>
                        <div className={cn("px-4 py-2.5 rounded-2xl text-[13px]",
                          isMe ? "bg-[#e5e7fa] text-slate-800 rounded-tr-sm" : "bg-white border border-slate-200 text-slate-800 rounded-tl-sm")}>
                          {msg.message}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Message Input */}
              <div className="px-6 py-4 border-t border-slate-100 bg-white flex gap-3 items-center">
                <input 
                  value={newMessage} 
                  onChange={e => setNewMessage(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleSend()}
                  placeholder="Type a message... (Enter to send)"
                  className="flex-1 text-sm border border-slate-200 bg-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#000080]" 
                />
                <button 
                  onClick={handleSend} 
                  disabled={!newMessage.trim()}
                  className="px-6 py-2.5 bg-[#a2a5d8] hover:bg-[#8286c9] text-white rounded-lg text-sm font-semibold disabled:opacity-50 transition-colors">
                  Send
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">Select a task</div>
          )}
        </div>
      </div>

      {/* Task Creation Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden animate-fade-in">
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">Create New Task</h3>
              <button onClick={() => setIsCreateOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Title</label>
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Task title..." className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#000080]" autoFocus />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Description</label>
                <textarea value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Details..." rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#000080]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {!businessId && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Business</label>
                    <select value={newBiz} onChange={(e) => setNewBiz(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#000080]">
                      {BUSINESSES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                )}
                <div className={businessId ? "col-span-2" : ""}>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Assign To</label>
                  <select value={newAssignee} onChange={(e) => setNewAssignee(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#000080]">
                    {assignableProfiles.map((p) => <option key={p.userId} value={p.userId}>{p.name} ({p.title})</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Due Date</label>
                  <input type="date" value={newDueDate} onChange={(e) => setNewDueDate(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#000080]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Priority</label>
                  <select value={newPriority} onChange={(e) => setNewPriority(e.target.value as Task["priority"])} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#000080]">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <button onClick={() => setIsCreateOpen(false)} className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors">Cancel</button>
              <button onClick={handleAdd} disabled={!newTitle.trim()} className="bg-[#000080] hover:bg-blue-900 disabled:opacity-50 text-white px-5 py-2 rounded-lg text-sm font-bold transition-colors">Create Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

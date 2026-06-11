import React, { useState, useMemo } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Plus, Calendar, Briefcase, Search, Filter, LayoutList, KanbanSquare, X, Clock, CheckCircle2 } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn, priorityColor, taskTypeLabel } from "../../lib/utils";
import type { Task, TaskStatus } from "../../types";
import { BUSINESSES } from "../../data/mockData";
import { ROLE_PROFILES } from "../../config/roles";

const COLS: { id: TaskStatus; label: string; color: string }[] = [
  { id: "pending", label: "Pending", color: "#64748B" },
  { id: "inprogress", label: "In Progress", color: "#2563EB" },
  { id: "escalated", label: "Escalated", color: "#DC2626" },
  { id: "completed", label: "Completed", color: "#22C55E" },
];

export default function Tasks({ businessId, embedded }: { businessId?: string; embedded?: boolean }) {
  const { tasks, updateTaskStatus, addTask, currentRole, currentUser } = useAppStore();
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "completed">("active");
  const [dateFilter, setDateFilter] = useState<"all" | "created_today" | "due_soon" | "custom">("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedBiz, setSelectedBiz] = useState<string>(businessId || "all");
  
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newBiz, setNewBiz] = useState(businessId || BUSINESSES[0].id);
  const [newAssignee, setNewAssignee] = useState(currentUser.userId);
  const [newDueDate, setNewDueDate] = useState(new Date().toISOString().slice(0, 10));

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

  const roleFilteredTasks = currentRole === "salesperson"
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
      let statusMatch = true;
      if (statusFilter === "active") statusMatch = t.status !== "completed";
      if (statusFilter === "completed") statusMatch = t.status === "completed";

      let dateMatch = true;
      if (dateFilter === "created_today") dateMatch = t.createdAt === today;
      if (dateFilter === "due_soon") dateMatch = t.dueDate <= limitDate;
      if (dateFilter === "custom") {
        if (fromDate) dateMatch = dateMatch && t.dueDate >= fromDate;
        if (toDate) dateMatch = dateMatch && t.dueDate <= toDate;
      }

      return statusMatch && dateMatch;
    });
  }, [roleFilteredTasks, statusFilter, dateFilter, fromDate, toDate]);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    updateTaskStatus(result.draggableId, result.destination.droppableId as TaskStatus);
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
      priority: "medium",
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
            <button onClick={() => setViewMode("kanban")} className={cn("p-1.5 rounded-md transition-colors", viewMode === "kanban" ? "bg-slate-100 text-[#000080]" : "text-slate-400 hover:text-slate-600")}><KanbanSquare size={18} /></button>
            <button onClick={() => setViewMode("list")} className={cn("p-1.5 rounded-md transition-colors", viewMode === "list" ? "bg-slate-100 text-[#000080]" : "text-slate-400 hover:text-slate-600")}><LayoutList size={18} /></button>
          </div>
          
          {canManageTasks && (
            <button onClick={() => setIsCreateOpen(true)} className="flex items-center gap-2 bg-[#000080] hover:bg-blue-900 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm shadow-sm">
              <Plus size={16} /> Create Task
            </button>
          )}
        </div>
      </div>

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
            <input 
              type="date" 
              value={fromDate} 
              onChange={e => setFromDate(e.target.value)} 
              className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 outline-none focus:ring-1 focus:ring-[#000080]" 
            />
            <span className="text-xs text-slate-500 font-medium">To</span>
            <input 
              type="date" 
              value={toDate} 
              onChange={e => setToDate(e.target.value)} 
              className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-700 outline-none focus:ring-1 focus:ring-[#000080]" 
            />
          </div>
        )}
      </div>
      
      {viewMode === "kanban" ? (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 overflow-x-auto pb-4 flex-1 items-start min-h-[500px]">
            {COLS.map((col) => {
              const colTasks = filteredTasks.filter((t) => t.status === col.id);
              return (
                <div key={col.id} className="flex flex-col flex-shrink-0 w-80 bg-[#EBECF0] rounded-xl max-h-full">
                  <div className="p-3 pl-4 flex items-center justify-between sticky top-0 bg-[#EBECF0] rounded-t-xl z-10">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-semibold text-[#172B4D]">{col.label}</span>
                      <span className="text-xs bg-[#DFE1E6] text-[#172B4D] px-2 py-0.5 rounded-full font-medium">{colTasks.length}</span>
                    </div>
                  </div>
                  
                  <div className="p-2 pt-0 flex-1 overflow-y-auto">
                    <Droppable droppableId={col.id}>
                      {(provided) => (
                        <div ref={provided.innerRef} {...provided.droppableProps} className="min-h-[150px] flex flex-col gap-2">
                          {colTasks.map((task, index) => (
                            <Draggable key={task.id} draggableId={task.id} index={index}>
                              {(prov, snapshot) => (
                                <div 
                                  ref={prov.innerRef} 
                                  {...prov.draggableProps} 
                                  {...prov.dragHandleProps} 
                                  onClick={() => setSelectedTask(task)}
                                  className={cn(
                                    "bg-white rounded-lg p-3 shadow-sm border border-slate-200 hover:border-blue-300 transition-colors group cursor-grab active:cursor-grabbing",
                                    snapshot.isDragging && "shadow-lg rotate-2"
                                  )}
                                >
                                  <div className="font-medium text-[14px] text-[#172B4D] leading-snug">{task.title}</div>
                                  {task.description && <div className="text-xs text-[#5E6C84] mt-1.5 line-clamp-2">{task.description}</div>}
                                  
                                  <div className="flex flex-wrap gap-1.5 mt-3">
                                    <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded", priorityColor(task.priority))}>{task.priority}</span>
                                    {!businessId && selectedBiz === "all" && (
                                      <span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded flex items-center gap-1">
                                        <Briefcase size={10} />
                                        {task.businessName.split(" ")[0]}
                                      </span>
                                    )}
                                  </div>
                                  
                                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                                    <div className="flex items-center gap-1 text-[11px] text-[#5E6C84] font-medium">
                                      <Calendar size={12} />
                                      {task.dueDate}
                                    </div>
                                    <div className="w-6 h-6 rounded-full bg-[#DFE1E6] flex items-center justify-center text-[10px] font-bold text-[#172B4D]" title={task.assigneeName}>
                                      {task.assigneeName.split(" ").map(n => n[0]).join("").substring(0, 2)}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </div>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3 text-left">Task</th>
                  {!businessId && selectedBiz === "all" && <th className="px-4 py-3 text-left">Business</th>}
                  <th className="px-4 py-3 text-left">Assignee</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-center">Priority</th>
                  <th className="px-4 py-3 text-right">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500">No tasks found for the selected filters.</td>
                  </tr>
                ) : filteredTasks.map((task) => (
                  <tr key={task.id} onClick={() => setSelectedTask(task)} className="hover:bg-slate-50 cursor-pointer transition-colors group">
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-800 group-hover:text-[#000080] transition-colors">{task.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{taskTypeLabel(task.type)} · Created {task.createdAt}</div>
                    </td>
                    {!businessId && selectedBiz === "all" && <td className="px-4 py-3 text-slate-600">{task.businessName}</td>}
                    <td className="px-4 py-3 text-slate-600">{task.assigneeName}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", 
                        task.status === "completed" ? "bg-emerald-100 text-emerald-700" : 
                        task.status === "escalated" ? "bg-red-100 text-red-700" : 
                        task.status === "inprogress" ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-700"
                      )}>{task.status.replace("inprogress", "in progress")}</span>
                    </td>
                    <td className="px-4 py-3 text-center"><span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", priorityColor(task.priority))}>{task.priority}</span></td>
                    <td className="px-4 py-3 text-right font-medium text-slate-600">{task.dueDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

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
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Task title..." className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" autoFocus />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Description</label>
                <textarea value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Details..." rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {!businessId && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Business</label>
                    <select value={newBiz} onChange={(e) => setNewBiz(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      {BUSINESSES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                )}
                <div className={businessId ? "col-span-2" : ""}>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Assign To</label>
                  <select value={newAssignee} onChange={(e) => setNewAssignee(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    {assignableProfiles.map((p) => <option key={p.userId} value={p.userId}>{p.name} ({p.title})</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Due Date</label>
                <input type="date" value={newDueDate} onChange={(e) => setNewDueDate(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" />
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <button onClick={() => setIsCreateOpen(false)} className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors">Cancel</button>
              <button onClick={handleAdd} disabled={!newTitle.trim()} className="bg-[#000080] hover:bg-blue-900 disabled:opacity-50 text-white px-5 py-2 rounded-lg text-sm font-bold transition-colors">Create Task</button>
            </div>
          </div>
        </div>
      )}

      {/* Task Details Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden animate-fade-in">
            <div className="flex justify-between items-start p-5 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-bold text-slate-800 leading-tight">{selectedTask.title}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", 
                    selectedTask.status === "completed" ? "bg-emerald-100 text-emerald-700" : 
                    selectedTask.status === "escalated" ? "bg-red-100 text-red-700" : 
                    selectedTask.status === "inprogress" ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-700"
                  )}>{selectedTask.status.replace("inprogress", "in progress")}</span>
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", priorityColor(selectedTask.priority))}>{selectedTask.priority} Priority</span>
                </div>
              </div>
              <button onClick={() => setSelectedTask(null)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="p-5 space-y-5">
              {selectedTask.description && (
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">Description</h4>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">{selectedTask.description}</p>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div>
                  <div className="text-xs text-slate-500 font-semibold mb-1">Assignee</div>
                  <div className="text-sm font-bold text-slate-800">{selectedTask.assigneeName}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold mb-1">Business</div>
                  <div className="text-sm font-bold text-slate-800">{selectedTask.businessName}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold mb-1 flex items-center gap-1"><Calendar size={12} /> Due Date</div>
                  <div className="text-sm font-bold text-slate-800">{selectedTask.dueDate}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold mb-1">Created At</div>
                  <div className="text-sm font-bold text-slate-800">{selectedTask.createdAt}</div>
                </div>
              </div>

              {canManageTasks && selectedTask.status !== "completed" && (
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Quick Actions</h4>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => { updateTaskStatus(selectedTask.id, "inprogress"); setSelectedTask({ ...selectedTask, status: "inprogress" }); }}
                      className="flex-1 bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 text-sm font-semibold py-2 rounded-lg transition-colors"
                    >
                      Start Task
                    </button>
                    <button 
                      onClick={() => { updateTaskStatus(selectedTask.id, "completed"); setSelectedTask({ ...selectedTask, status: "completed" }); }}
                      className="flex-1 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 text-sm font-semibold py-2 rounded-lg transition-colors"
                    >
                      Mark Complete
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

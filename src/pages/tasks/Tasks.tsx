import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Plus, Calendar, Briefcase } from "lucide-react";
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

export default function Tasks() {
  const { tasks, updateTaskStatus, addTask, currentRole } = useAppStore();
  const [addingCol, setAddingCol] = useState<TaskStatus | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newBiz, setNewBiz] = useState(BUSINESSES[0].id);
  const [newAssignee, setNewAssignee] = useState(ROLE_PROFILES[0].userId);
  const [selectedBiz, setSelectedBiz] = useState<string>("all");

  const canManageTasks = currentRole === "owner" || currentRole === "gm";

  const visibleBusinesses = currentRole === "manager" 
    ? BUSINESSES.filter(b => b.id === "b1") 
    : BUSINESSES;

  const bizTasks = selectedBiz === "all" ? tasks : tasks.filter(t => t.businessId === selectedBiz);

  const filteredTasks = currentRole === "salesperson"
    ? bizTasks.filter((t) => t.assigneeId === "sp1")
    : currentRole === "manager"
    ? bizTasks.filter((t) => t.businessId === "b1")
    : bizTasks;

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    updateTaskStatus(result.draggableId, result.destination.droppableId as TaskStatus);
  };

  const handleAdd = () => {
    if (!newTitle.trim() || !addingCol) return;
    const biz = BUSINESSES.find((b) => b.id === newBiz)!;
    const assignee = ROLE_PROFILES.find(p => p.userId === newAssignee) || ROLE_PROFILES[0];
    
    addTask({
      id: `t-${Date.now()}`, 
      title: newTitle.trim(), 
      description: "",
      type: "general", 
      status: addingCol, 
      priority: "medium",
      assigneeId: assignee.userId, 
      assigneeName: assignee.name,
      businessId: biz.id, 
      businessName: biz.name, 
      businessType: biz.type,
      dueDate: new Date().toISOString().slice(0, 10), 
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setNewTitle(""); 
    setAddingCol(null);
  };

  return (
    <div className="p-8 animate-fade-in flex-1 bg-[#F4F5F7] min-h-full">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Task Management</h2>
          <p className="text-sm text-slate-500 mt-1">Manage and track business operations</p>
        </div>
        
        <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm max-w-full overflow-x-auto">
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
      </div>
      
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-4 h-full min-h-[600px] items-start">
          {COLS.map((col) => {
            const colTasks = filteredTasks.filter((t) => t.status === col.id);
            return (
              <div key={col.id} className="flex flex-col flex-shrink-0 w-80 bg-[#EBECF0] rounded-xl">
                <div className="p-3 pl-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold text-[#172B4D]">{col.label}</span>
                    <span className="text-xs bg-[#DFE1E6] text-[#172B4D] px-2 py-0.5 rounded-full font-medium">{colTasks.length}</span>
                  </div>
                  {canManageTasks && (
                    <button onClick={() => setAddingCol(col.id)} className="p-1.5 hover:bg-[#DFE1E6] rounded text-[#42526E] transition-colors"><Plus size={16} /></button>
                  )}
                </div>
                
                <div className="p-2 pt-0 flex-1 flex flex-col gap-2">
                  {addingCol === col.id && (
                    <div className="bg-white rounded-lg p-3 shadow-sm border border-slate-200 space-y-2.5">
                      <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="What needs to be done?" className="w-full text-sm text-[#172B4D] placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded p-1" autoFocus />
                      
                      <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
                        <select value={newBiz} onChange={(e) => setNewBiz(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500">
                          {BUSINESSES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                        </select>
                        
                        <select value={newAssignee} onChange={(e) => setNewAssignee(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500">
                          {ROLE_PROFILES.map((p) => <option key={p.userId} value={p.userId}>{p.name} ({p.title})</option>)}
                        </select>
                      </div>
                      
                      <div className="flex gap-2 pt-1">
                        <button onClick={handleAdd} className="bg-[#0052CC] hover:bg-[#0047B3] text-white text-xs py-1.5 px-3 rounded font-medium transition-colors">Add</button>
                        <button onClick={() => setAddingCol(null)} className="hover:bg-slate-100 text-[#42526E] text-xs py-1.5 px-3 rounded font-medium transition-colors">Cancel</button>
                      </div>
                    </div>
                  )}
                  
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
                                className={cn(
                                  "bg-white rounded-lg p-3 shadow-sm border border-slate-200 hover:border-blue-300 transition-colors group cursor-grab active:cursor-grabbing",
                                  snapshot.isDragging && "shadow-lg rotate-2"
                                )}
                              >
                                <div className="font-medium text-[14px] text-[#172B4D] leading-snug">{task.title}</div>
                                <div className="text-xs text-[#5E6C84] mt-1.5 line-clamp-2">{task.description}</div>
                                
                                <div className="flex flex-wrap gap-1.5 mt-3">
                                  <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded", priorityColor(task.priority))}>{task.priority}</span>
                                  {selectedBiz === "all" && (
                                    <span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded flex items-center gap-1">
                                      <Briefcase size={10} />
                                      {task.businessName.split(" ")[0]}
                                    </span>
                                  )}
                                  <span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{taskTypeLabel(task.type)}</span>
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
    </div>
  );
}

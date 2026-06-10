import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Plus, Calendar, User } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn, priorityColor } from "../../lib/utils";
import type { Task } from "../../types";
import { BUSINESSES, EMPLOYEES } from "../../data/mockData";

const COLS: { id: Task["status"]; label: string; color: string }[] = [
  { id: "todo", label: "To Do", color: "#64748B" },
  { id: "inprogress", label: "In Progress", color: "#2563EB" },
  { id: "review", label: "Review", color: "#D97706" },
  { id: "done", label: "Done", color: "#22C55E" },
];

export default function Tasks() {
  const { tasks, updateTaskStatus, addTask, currentRole } = useAppStore();
  const [addingCol, setAddingCol] = useState<Task["status"] | null>(null);
  const [newTitle, setNewTitle] = useState("");
  
  const allowedBusinesses = (currentRole === "manager" || currentRole === "staff") 
    ? BUSINESSES.filter(b => b.id === "b1") 
    : BUSINESSES;

  const [newBiz, setNewBiz] = useState(allowedBusinesses[0]?.id || "");
  const [newAssignee, setNewAssignee] = useState("");

  const allowedEmployees = EMPLOYEES.filter(e => e.businessId === newBiz);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { draggableId, destination } = result;
    updateTaskStatus(draggableId, destination.droppableId as Task["status"]);
  };

  const handleAdd = () => {
    if (!newTitle.trim() || !addingCol) return;
    const biz = BUSINESSES.find((b) => b.id === newBiz)!;
    const emp = EMPLOYEES.find((e) => e.id === newAssignee) || { id: "e1", name: "Unassigned" };
    addTask({
      id: `t-${Date.now()}`,
      title: newTitle.trim(),
      description: "",
      status: addingCol,
      priority: "medium",
      assigneeId: emp.id,
      assigneeName: emp.name,
      businessId: biz.id,
      businessName: biz.name,
      dueDate: "",
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setNewTitle("");
    setAddingCol(null);
    setNewAssignee("");
  };

  return (
    <div className="p-8 animate-fade-in flex-1 bg-slate-950 text-slate-300 min-h-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">Task Management</h2>
        <p className="text-sm text-slate-400 mt-1">Drag cards between columns to update status</p>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {COLS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.id);
            return (
              <div key={col.id} className="flex flex-col gap-4">
                {/* Column header */}
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: col.color }} />
                    <span className="text-[15px] font-bold text-slate-100 tracking-wide">{col.label}</span>
                    <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-medium border border-slate-700">
                      {colTasks.length}
                    </span>
                  </div>
                  <button
                    onClick={() => { setAddingCol(col.id); setNewTitle(""); }}
                    className="w-7 h-7 rounded-lg hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Droppable */}
                <Droppable droppableId={col.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={cn(
                        "flex flex-col gap-3 min-h-[120px] rounded-2xl p-3 transition-colors border",
                        snapshot.isDraggingOver ? "bg-slate-800/80 border-slate-700" : "bg-slate-900 border-transparent"
                      )}
                    >
                      {colTasks.map((task, idx) => (
                        <Draggable key={task.id} draggableId={task.id} index={idx}>
                          {(prov, snap) => (
                            <div
                              ref={prov.innerRef}
                              {...prov.draggableProps}
                              {...prov.dragHandleProps}
                              className={cn(
                                "bg-slate-800 rounded-xl border border-slate-700 p-4 shadow-sm cursor-grab active:cursor-grabbing hover:border-slate-600 transition-all",
                                snap.isDragging && "rotate-2 shadow-xl ring-2 ring-blue-500/50 bg-slate-800"
                              )}
                            >
                              <div className="flex items-start justify-between gap-3 mb-2.5">
                                <p className="text-[15px] font-semibold text-white leading-snug">{task.title}</p>
                                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-md flex-shrink-0 uppercase tracking-wider", priorityColor(task.priority))}>
                                  {task.priority}
                                </span>
                              </div>
                              {task.description && (
                                <p className="text-[13px] text-slate-400 mb-3 line-clamp-2 leading-relaxed">{task.description}</p>
                              )}
                              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700/50">
                                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                                  <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center">
                                    <User size={10} className="text-slate-300" />
                                  </div>
                                  <span>{task.assigneeName.split(" ")[0]}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-medium bg-slate-900 text-slate-300 px-2 py-1 rounded-md border border-slate-700 shadow-sm">
                                    {task.businessName.split(" ")[0]}
                                  </span>
                                  {task.dueDate && (
                                    <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400 bg-slate-900/50 px-2 py-1 rounded-md">
                                      <Calendar size={11} />
                                      {task.dueDate.slice(5)}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}

                      {/* Add card inline */}
                      {addingCol === col.id && (
                        <div className="bg-slate-800 rounded-xl border border-blue-500/50 p-3 mt-1 shadow-lg shadow-blue-900/20">
                          <input
                            autoFocus
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            onKeyDown={(e) => { if (e.key === "Enter") handleAdd(); if (e.key === "Escape") setAddingCol(null); }}
                            placeholder="Task title…"
                            className="w-full text-[15px] bg-transparent outline-none text-white font-medium placeholder:text-slate-500 mb-3"
                          />
                          <select value={newBiz} onChange={(e) => { setNewBiz(e.target.value); setNewAssignee(""); }} className="w-full bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-sm py-1.5 px-3 mb-2 focus:outline-none focus:border-blue-500 transition-colors">
                            {allowedBusinesses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                          </select>
                          <select value={newAssignee} onChange={(e) => setNewAssignee(e.target.value)} className="w-full bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-sm py-1.5 px-3 mb-3 focus:outline-none focus:border-blue-500 transition-colors">
                            <option value="">Unassigned</option>
                            {allowedEmployees.map((e) => <option key={e.id} value={e.id}>{e.name} ({e.role})</option>)}
                          </select>
                          <div className="flex gap-2">
                            <button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg py-2 px-4 text-sm flex-1 transition-colors shadow-sm">Add Task</button>
                            <button onClick={() => setAddingCol(null)} className="text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg px-4 py-2 text-sm font-medium transition-colors">Cancel</button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
}

import React, { useState } from "react";
import { Wallet, AlertTriangle, CheckCircle, Clock, ChevronDown, ChevronRight } from "lucide-react";
import { APARTMENT_UNITS } from "../../data/realEstateMockData";
import { fmtNPR, cn } from "../../lib/utils";

const INS_COLORS: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-700 border-emerald-200",
  pending: "bg-slate-100 text-slate-500 border-slate-200",
  partial: "bg-amber-100 text-amber-700 border-amber-200",
  overdue: "bg-red-100 text-red-700 border-red-200",
};

const METHOD_LABELS: Record<string, string> = {
  cash: "💵 Cash",
  bank_transfer: "🏦 Bank Transfer",
  cheque: "📄 Cheque",
  digital: "📱 Digital",
};

export default function REPayments() {
  const [filter, setFilter] = useState<"all" | "pending" | "partial" | "paid" | "overdue">("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  // Only sold/reserved units have installment plans
  const units = APARTMENT_UNITS.filter(a => a.status === "sold" || a.status === "reserved");

  const allInstallments = units.flatMap(u =>
    u.installments.map(ins => ({ ...ins, apt: u }))
  );

  const totalCollected = allInstallments.filter(i => i.status === "paid").reduce((s, i) => s + i.paidAmount, 0);
  const totalPending = allInstallments.filter(i => i.status === "pending" || i.status === "partial").reduce((s, i) => s + (i.amount - i.paidAmount), 0);
  const overdueCount = allInstallments.filter(i => i.status === "partial" && i.dueDate && new Date(i.dueDate) < new Date()).length;

  const filtered = units.filter(u => {
    if (filter === "all") return true;
    return u.installments.some(i => i.status === filter);
  });

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div>
        <h2 className="text-xl font-extrabold text-[#000080]">Payments &amp; Installments</h2>
        <p className="text-sm text-slate-500">Track all installment schedules, collection status, and payment history</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Collected", value: fmtNPR(totalCollected, true), icon: CheckCircle, color: "bg-emerald-600", sub: `${allInstallments.filter(i => i.status === "paid").length} installments paid` },
          { label: "Pending Collection", value: fmtNPR(totalPending, true), icon: Clock, color: "bg-amber-500", sub: `${allInstallments.filter(i => i.status !== "paid").length} installments outstanding` },
          { label: "Overdue Alerts", value: overdueCount.toString(), icon: AlertTriangle, color: overdueCount > 0 ? "bg-red-500" : "bg-slate-400", sub: "Partial + past due date" },
          { label: "Fully Paid Units", value: units.filter(u => u.remainingBalance === 0).toString(), icon: Wallet, color: "bg-blue-600", sub: "All 3 installments complete" },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", k.color)}>
              <k.icon size={18} className="text-white" />
            </div>
            <div>
              <div className="text-xl font-extrabold text-[#000080]">{k.value}</div>
              <div className="text-xs text-slate-500">{k.label}</div>
              <div className="text-[10px] text-slate-400">{k.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "paid", "partial", "pending", "overdue"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={cn("px-4 py-1.5 rounded-full text-xs font-bold uppercase transition-all border",
              filter === f ? "bg-[#000080] text-white border-[#000080]" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
            )}>
            {f === "all" ? "All Units" : f}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filtered.map((unit) => {
          const isOpen = expanded === unit.id;
          const hasAlert = unit.installments.some(i => i.status === "partial" && i.dueDate && new Date(i.dueDate) < new Date());
          return (
            <div key={unit.id} className={cn("bg-white rounded-2xl border shadow-sm overflow-hidden transition-all", hasAlert ? "border-amber-300" : "border-slate-200")}>
              {/* Header row */}
              <button
                onClick={() => setExpanded(isOpen ? null : unit.id)}
                className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 text-left"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-800">{unit.name}</span>
                    {hasAlert && <AlertTriangle size={14} className="text-amber-500" />}
                    <span className="text-xs text-slate-400">{unit.type} · {unit.clientName ?? "No buyer yet"}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Total: {fmtNPR(unit.totalValue, true)} · Paid: <span className="text-emerald-600 font-semibold">{fmtNPR(unit.paidAmount, true)}</span> · Balance: <span className="text-amber-600 font-semibold">{fmtNPR(unit.remainingBalance, true)}</span>
                  </div>
                </div>
                {/* Collection progress bar */}
                <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                  <div className="w-32 bg-slate-100 rounded-full h-2">
                    <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${unit.totalValue > 0 ? (unit.paidAmount / unit.totalValue) * 100 : 0}%` }} />
                  </div>
                  <span className="text-xs font-bold text-slate-600 w-8">
                    {unit.totalValue > 0 ? Math.round((unit.paidAmount / unit.totalValue) * 100) : 0}%
                  </span>
                </div>
                {/* Installment badges */}
                <div className="flex gap-1 flex-shrink-0">
                  {unit.installments.map((ins) => (
                    <span key={ins.number} className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase", INS_COLORS[ins.status])}>I{ins.number}</span>
                  ))}
                </div>
                {isOpen ? <ChevronDown size={16} className="text-slate-400 flex-shrink-0" /> : <ChevronRight size={16} className="text-slate-400 flex-shrink-0" />}
              </button>

              {/* Expanded installment details */}
              {isOpen && (
                <div className="border-t border-slate-100 p-4 space-y-3 bg-slate-50">
                  {unit.installments.map((ins) => {
                    const isOverdue = ins.status === "partial" && ins.dueDate && new Date(ins.dueDate) < new Date();
                    return (
                      <div key={ins.number} className={cn("rounded-xl border p-4", isOverdue ? "bg-amber-50 border-amber-200" : ins.status === "paid" ? "bg-emerald-50 border-emerald-200" : "bg-white border-slate-200")}>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-800">Installment {ins.number}</span>
                              <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border", INS_COLORS[ins.status])}>{ins.status}</span>
                              {isOverdue && <span className="text-[10px] text-red-600 font-bold">⚠ OVERDUE</span>}
                            </div>
                            {ins.dueDate && <div className="text-xs text-slate-500 mt-1">Due Date: <span className="font-semibold">{ins.dueDate}</span></div>}
                            {ins.paidDate && <div className="text-xs text-slate-500">Paid On: <span className="text-emerald-700 font-semibold">{ins.paidDate}</span></div>}
                            {ins.paymentMethod && <div className="text-xs text-slate-500">Method: {METHOD_LABELS[ins.paymentMethod] ?? ins.paymentMethod}</div>}
                            {ins.notes && <div className="text-xs text-slate-400 italic mt-1">{ins.notes}</div>}
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-lg font-extrabold text-[#000080]">{fmtNPR(ins.amount)}</div>
                            {ins.paidAmount > 0 && ins.paidAmount < ins.amount && (
                              <div className="text-xs text-emerald-600">Paid: {fmtNPR(ins.paidAmount)}</div>
                            )}
                            {ins.paidAmount < ins.amount && ins.status !== "pending" && (
                              <div className="text-xs text-red-600 font-bold">Remaining: {fmtNPR(ins.amount - ins.paidAmount)}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400 bg-white rounded-2xl border border-slate-200">
            <Wallet size={36} className="mx-auto mb-3 opacity-40" />
            <p className="font-medium">No installment records found</p>
          </div>
        )}
      </div>
    </div>
  );
}

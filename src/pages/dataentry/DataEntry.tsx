import React, { useState } from "react";
import { CheckCircle2, Clock, XCircle, ClipboardList, UserCheck, Upload } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { BUSINESSES, EMPLOYEES } from "../../data/mockData";
import { fmtNPR, cn, statusColor } from "../../lib/utils";
import type { SalesEntry } from "../../types";

type FormTab = "sales" | "attendance" | "approvals" | "submit_report";

export default function DataEntry() {
  const { salesEntries, addSalesEntry, approveSalesEntry, rejectSalesEntry, currentRole } = useAppStore();
  const [tab, setTab] = useState<FormTab>("sales");
  const [saved, setSaved] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [previewData, setPreviewData] = useState<any[]>([]);

  // Derive allowed businesses
  const allowedBusinesses = (currentRole === "manager" || currentRole === "staff") 
    ? BUSINESSES.filter(b => b.id === "b1") 
    : BUSINESSES;

  const allowedEmployees = (currentRole === "manager" || currentRole === "staff")
    ? EMPLOYEES.filter(e => e.businessId === "b1")
    : EMPLOYEES;

  const tabsToDisplay: FormTab[] = ["sales", "attendance", "submit_report"];
  if (currentRole !== "staff") tabsToDisplay.push("approvals");

  // Sales form state
  const [form, setForm] = useState({ businessId: allowedBusinesses[0]?.id || "", product: "", quantity: "", revenue: "" });

  const handleSalesSubmit = () => {
    if (!form.product || !form.quantity || !form.revenue) return;
    const biz = BUSINESSES.find((b) => b.id === form.businessId)!;
    addSalesEntry({
      id: `s-${Date.now()}`,
      businessId: biz.id,
      product: form.product,
      quantity: Number(form.quantity),
      revenue: Number(form.revenue),
      date: new Date().toISOString().slice(0, 10),
      staffId: "e7",
      staffName: "Hari Bhandari",
      status: "pending",
    });
    setForm({ businessId: allowedBusinesses[0]?.id || "", product: "", quantity: "", revenue: "" });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileUploaded(true);
      // Mock parsing excel data
      setTimeout(() => {
        setPreviewData([
          { id: "p1", product: "Bulk Cement Bags", quantity: 50, revenue: 45000, status: "draft" },
          { id: "p2", product: "Steel Rods 8mm", quantity: 120, revenue: 110000, status: "draft" },
          { id: "p3", product: "Safety Gear Box", quantity: 15, revenue: 35000, status: "draft" },
        ]);
      }, 800);
    }
  };

  const pending = salesEntries.filter((s) => s.status === "pending");

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Data Entry Centre</h2>
        <p className="text-sm text-muted mt-0.5">Submit daily records — sales, attendance, and manager approvals</p>
      </div>

      {/* Tab switcher */}
      <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {tabsToDisplay.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-lg transition-all capitalize",
              tab === t ? "bg-white text-slate-800 shadow-card" : "text-muted hover:text-slate-700"
            )}
          >
            {t === "approvals" ? `Approvals${pending.length ? ` (${pending.length})` : ""}` : 
             t === "submit_report" ? "Submit Report" : 
             t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Sales entry form */}
      {tab === "sales" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Input Forms */}
          <div className="lg:col-span-1 space-y-5">
            {/* Manual Entry */}
            <div className="card p-5 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <ClipboardList size={16} className="text-blue-600" />
                <span className="font-semibold text-slate-800">Manual Entry</span>
              </div>
              <div>
                <label className="label">Business</label>
                <select value={form.businessId} onChange={(e) => setForm({ ...form, businessId: e.target.value })} className="input text-sm">
                  {allowedBusinesses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Product / Service</label>
                <input
                  value={form.product}
                  onChange={(e) => setForm({ ...form, product: e.target.value })}
                  placeholder="e.g. Steel Rods (12mm)"
                  className="input text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Quantity</label>
                  <input
                    type="number"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="0"
                    className="input text-sm"
                  />
                </div>
                <div>
                  <label className="label">Revenue (NPR)</label>
                  <input
                    type="number"
                    value={form.revenue}
                    onChange={(e) => setForm({ ...form, revenue: e.target.value })}
                    placeholder="0"
                    className="input text-sm"
                  />
                </div>
              </div>
              <button
                onClick={handleSalesSubmit}
                disabled={!form.product || !form.quantity || !form.revenue}
                className="btn-primary w-full py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saved ? "✅ Submitted" : "Submit Single Entry"}
              </button>
            </div>

            {/* Bulk Upload */}
            <div className="card p-5 border-dashed border-2 border-slate-200 text-center bg-slate-50 relative hover:bg-slate-100 transition-colors">
              <input 
                type="file" 
                accept=".xlsx,.xls,.csv,.docx" 
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              />
              <Upload size={24} className="text-blue-500 mx-auto mb-2" />
              <div className="text-sm font-semibold text-slate-800">Bulk Upload Data</div>
              <div className="text-xs text-muted mt-1 leading-relaxed px-4">
                Drag & drop Excel, CSV, or DOCX files here to auto-extract records.
              </div>
              <div className="mt-3 inline-flex items-center justify-center px-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 shadow-sm pointer-events-none">
                Browse Files
              </div>
            </div>
          </div>

          {/* Right Column: Data Table */}
          <div className="lg:col-span-2">
            <div className="card overflow-hidden flex flex-col h-full min-h-[500px]">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between bg-slate-50">
                <div className="font-semibold text-slate-800">
                  {previewData.length > 0 ? "Data Preview (Drafts)" : "Recent Sales Entries"}
                </div>
                {previewData.length > 0 && (
                  <button 
                    onClick={() => { setPreviewData([]); setSaved(true); setTimeout(() => setSaved(false), 2500); }}
                    className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Submit All Drafts
                  </button>
                )}
              </div>
              
              <div className="flex-1 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50/50">
                    <tr className="border-b border-border text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      <th className="px-5 py-3 font-medium">Product / Service</th>
                      <th className="px-5 py-3 font-medium">Quantity</th>
                      <th className="px-5 py-3 font-medium">Revenue</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                      <th className="px-5 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {/* Drafts / Previews from Excel */}
                    {previewData.map((d) => (
                      <tr key={d.id} className="bg-blue-50/30 hover:bg-blue-50/50 transition-colors">
                        <td className="px-5 py-3">
                          <input type="text" defaultValue={d.product} className="bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none w-full text-slate-800" />
                        </td>
                        <td className="px-5 py-3">
                          <input type="number" defaultValue={d.quantity} className="bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none w-16 text-slate-800" />
                        </td>
                        <td className="px-5 py-3 font-medium text-slate-800">
                          <input type="number" defaultValue={d.revenue} className="bg-transparent border-b border-slate-300 focus:border-blue-500 outline-none w-24 text-slate-800" />
                        </td>
                        <td className="px-5 py-3">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">draft</span>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <button className="text-xs text-red-500 hover:text-red-700 font-medium" onClick={() => setPreviewData(previewData.filter(x => x.id !== d.id))}>Remove</button>
                        </td>
                      </tr>
                    ))}

                    {/* Confirmed / Historical Entries */}
                    {salesEntries.slice(0, 10).map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3">
                          <div className="font-medium text-slate-800">{s.product}</div>
                          <div className="text-[11px] text-muted">{s.date} · {s.staffName}</div>
                        </td>
                        <td className="px-5 py-3 text-slate-600">{s.quantity}</td>
                        <td className="px-5 py-3 font-semibold text-slate-800">{fmtNPR(s.revenue, true)}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-1.5">
                            <div className={cn("w-1.5 h-1.5 rounded-full", statusColor(s.status))} />
                            <span className={cn("text-[11px] font-medium capitalize",
                              s.status === "approved" ? "text-emerald-700" : s.status === "pending" ? "text-amber-700" : "text-red-600"
                            )}>{s.status}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <button className="text-xs text-slate-400 hover:text-slate-600 font-medium" disabled={s.status !== "pending"}>Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Attendance tab */}
      {tab === "attendance" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-5">
            <div className="card p-5 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <UserCheck size={16} className="text-blue-600" />
                <span className="font-semibold text-slate-800">Mark Attendance</span>
              </div>
              <div>
                <label className="label">Business</label>
                <select className="input text-sm">
                  {allowedBusinesses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Employee</label>
                <select className="input text-sm">
                  {allowedEmployees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Check In</label>
                  <input type="time" defaultValue="09:00" className="input text-sm" />
                </div>
                <div>
                  <label className="label">Check Out</label>
                  <input type="time" defaultValue="18:00" className="input text-sm" />
                </div>
              </div>
              <div>
                <label className="label">Status</label>
                <select className="input text-sm">
                  {["present", "late", "half-day", "absent"].map((s) => (
                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                  ))}
                </select>
              </div>
              <button className="btn-primary w-full py-2.5">Submit Attendance</button>
            </div>

            {/* CSV upload */}
            <div className="card p-5 border-dashed border-2 border-slate-200 text-center bg-slate-50 relative hover:bg-slate-100 transition-colors">
              <input 
                type="file" 
                accept=".xlsx,.xls,.csv" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              />
              <Upload size={24} className="text-blue-500 mx-auto mb-2" />
              <div className="text-sm font-semibold text-slate-800">Upload CSV / Excel</div>
              <div className="text-xs text-muted mt-1 px-4">Drag & drop attendance sheets to log bulk entries</div>
              <div className="mt-3 inline-flex items-center justify-center px-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 shadow-sm pointer-events-none">
                Browse Files
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="card overflow-hidden h-full min-h-[400px] flex flex-col">
              <div className="px-5 py-4 border-b border-border bg-slate-50 font-semibold text-slate-800">
                Recent Attendance Logs
              </div>
              <div className="flex-1 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50/50">
                    <tr className="border-b border-border text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      <th className="px-5 py-3 font-medium">Employee</th>
                      <th className="px-5 py-3 font-medium">Time</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {/* Mock static entries for UI purposes */}
                    {[
                      { name: "Hari Bhandari", in: "09:00", out: "18:00", status: "present", c: "bg-emerald-100 text-emerald-700" },
                      { name: "Binod Karmacharya", in: "09:15", out: "18:00", status: "late", c: "bg-amber-100 text-amber-700" },
                      { name: "Sita Rana", in: "-", out: "-", status: "absent", c: "bg-red-100 text-red-700" }
                    ].map((e, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 font-medium text-slate-800">{e.name}</td>
                        <td className="px-5 py-3 text-slate-600">{e.in} → {e.out}</td>
                        <td className="px-5 py-3">
                          <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium capitalize", e.c)}>{e.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Approvals tab */}
      {tab === "approvals" && (
        <div className="max-w-2xl space-y-3">
          {pending.length === 0 ? (
            <div className="card p-8 text-center">
              <CheckCircle2 size={32} className="text-emerald-500 mx-auto mb-2" />
              <div className="text-sm font-medium text-slate-700">All caught up!</div>
              <div className="text-xs text-muted mt-1">No pending approvals at this time.</div>
            </div>
          ) : pending.map((s) => (
            <div key={s.id} className="card p-4 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-800">{s.product}</span>
                  <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium">pending</span>
                </div>
                <div className="text-xs text-muted mt-0.5">
                  {s.date} · {s.staffName} · Qty: {s.quantity} · {fmtNPR(s.revenue, true)}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => approveSalesEntry(s.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors"
                >
                  <CheckCircle2 size={12} /> Approve
                </button>
                <button
                  onClick={() => rejectSalesEntry(s.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <XCircle size={12} /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Submit Report tab */}
      {tab === "submit_report" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-5">
            <div className="card p-5 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <Upload size={16} className="text-blue-600" />
                <span className="font-semibold text-slate-800">Send Report to HQ</span>
              </div>
              <div>
                <label className="label">Select Recipient</label>
                <select className="input text-sm">
                  <option value="all">Adarsha Shrestha & Rabindra Shrestha</option>
                  <option value="gm">Adarsha Shrestha (Group Manager)</option>
                  <option value="owner">Rabindra Shrestha (Owner)</option>
                </select>
              </div>
              <div>
                <label className="label">Report Title / Summary</label>
                <input type="text" placeholder="e.g. June Sales Report - Everest Construction" className="input text-sm" />
              </div>
              <div>
                <label className="label">Attachments</label>
                <div className="card p-4 border-dashed border-2 border-slate-200 text-center bg-slate-50 relative hover:bg-slate-100 transition-colors">
                  <input 
                    type="file" 
                    accept=".xlsx,.xls,.docx,.pdf" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                  />
                  <Upload size={20} className="text-blue-500 mx-auto mb-2" />
                  <div className="text-xs font-semibold text-slate-800">Upload DOCX, PDF, Excel</div>
                  <div className="text-[10px] text-muted mt-1">Drag & drop files here</div>
                </div>
              </div>
              <button className="btn-primary w-full py-2.5">
                Send Report
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="card overflow-hidden h-full min-h-[400px] flex flex-col">
              <div className="px-5 py-4 border-b border-border bg-slate-50 font-semibold text-slate-800">
                Previously Sent Reports
              </div>
              <div className="flex-1 overflow-x-auto p-4 space-y-3">
                {[
                  { title: "May 2025 Comprehensive Operations", to: "Adarsha Shrestha", date: "June 1, 2025", files: "may_ops_v2.docx" },
                  { title: "Weekly Resource Allocation", to: "Rabindra Shrestha", date: "May 28, 2025", files: "resources.xlsx" },
                ].map((r, i) => (
                  <div key={i} className="border border-border rounded-xl p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-semibold text-slate-800 text-sm">{r.title}</div>
                      <div className="text-xs text-muted">{r.date}</div>
                    </div>
                    <div className="text-xs text-slate-600 mb-2">Sent to: <span className="font-medium text-slate-800">{r.to}</span></div>
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-[10px] font-medium border border-blue-100">
                      <Upload size={10} /> {r.files}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React from "react";
import { Download, FileText, Factory, TrendingUp, Users, Package, Wallet } from "lucide-react";

export default function FacReports() {
  const reports = [
    {
      id: "r1",
      name: "Production Yield Report",
      category: "Production",
      desc: "Detailed batch-wise production volume, machine utilization, and quality grading.",
      icon: Factory,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      id: "r2",
      name: "Sales & Revenue Analytics",
      category: "Finance",
      desc: "Monthly revenue trends, product-wise sales breakdown, and performance vs targets.",
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      id: "r3",
      name: "Inventory Movement Report",
      category: "Inventory",
      desc: "Raw material consumption, WIP tracking, and finished goods stock valuation.",
      icon: Package,
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      id: "r4",
      name: "Collections & Aging Summary",
      category: "Finance",
      desc: "Invoice aging buckets, overdue accounts, and client-wise outstanding balance.",
      icon: Wallet,
      color: "text-red-600",
      bg: "bg-red-50"
    },
    {
      id: "r5",
      name: "Salesperson Performance",
      category: "Sales",
      desc: "Sales achievement, collection efficiency, and active orders by salesperson.",
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-50"
    },
    {
      id: "r6",
      name: "Order Fulfillment Report",
      category: "Production",
      desc: "Open orders, dispatch status, delivery timelines, and delayed shipments.",
      icon: FileText,
      color: "text-slate-600",
      bg: "bg-slate-100"
    }
  ];

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">
      <div className="mb-4">
        <h2 className="text-xl font-extrabold text-[#000080]">Reports & Analytics</h2>
        <p className="text-sm text-slate-500">Downloadable system reports and data exports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => (
          <div key={report.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full group">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${report.bg} ${report.color} group-hover:scale-110 transition-transform`}>
                <report.icon size={24} />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded border uppercase text-slate-500 bg-slate-50 border-slate-200 tracking-wider">
                {report.category}
              </span>
            </div>
            
            <h3 className="text-sm font-bold text-slate-800 mb-2">{report.name}</h3>
            <p className="text-xs text-slate-500 mb-6 flex-1">{report.desc}</p>
            
            <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-[#000080] hover:text-white hover:border-[#000080] transition-colors">
              <Download size={16} />
              Download Report
            </button>
          </div>
        ))}
      </div>
      
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm mt-8">
         <h3 className="text-sm font-bold text-slate-800 mb-2">Custom Data Export</h3>
         <p className="text-xs text-slate-500 mb-4">Select date range and module to export raw data to CSV/Excel.</p>
         
         <div className="flex flex-wrap gap-4 items-end">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Start Date</label>
              <input type="date" className="block w-40 text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-[#000080]" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">End Date</label>
              <input type="date" className="block w-40 text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-[#000080]" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Module</label>
              <select className="block w-48 text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-[#000080]">
                <option>All Modules</option>
                <option>Production Records</option>
                <option>Inventory Logs</option>
                <option>Invoices & Collections</option>
                <option>Sales Data</option>
              </select>
            </div>
            <button className="px-5 py-2 bg-slate-800 text-white rounded-lg text-sm font-semibold hover:bg-slate-900 transition-colors">
              Generate Custom Export
            </button>
         </div>
      </div>
    </div>
  );
}

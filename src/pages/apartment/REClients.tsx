import React, { useState } from "react";
import { CLIENT_VISITS, APARTMENT_UNITS, RE_SALESPEOPLE } from "../../data/realEstateMockData";
import { cn } from "../../lib/utils";
import type { VisitFeedback } from "../../types";

const FEEDBACK_LABEL: Record<VisitFeedback, string> = {
  interested: "Interested",
  not_interested: "Not Interested",
  negotiating: "Negotiating",
  follow_up_required: "Follow-up Required",
};

const FEEDBACK_STYLE: Record<VisitFeedback, string> = {
  interested: "text-emerald-700 bg-emerald-50 border-emerald-200",
  not_interested: "text-red-700 bg-red-50 border-red-200",
  negotiating: "text-amber-700 bg-amber-50 border-amber-200",
  follow_up_required: "text-blue-700 bg-blue-50 border-blue-200",
};

const STATUS_STYLE: Record<string, string> = {
  no_action: "text-slate-500 bg-slate-50",
  negotiating: "text-amber-700 bg-amber-50",
  booked: "text-emerald-700 bg-emerald-50",
  dropped: "text-red-600 bg-red-50",
};

const STATUS_LABEL: Record<string, string> = {
  no_action: "No Action",
  negotiating: "Negotiating",
  booked: "Booked",
  dropped: "Dropped",
};

export default function REClients() {
  const [search, setSearch] = useState("");
  const [feedbackFilter, setFeedbackFilter] = useState<VisitFeedback | "all">("all");
  const [salespersonFilter, setSalespersonFilter] = useState("all");
  const [aptFilter, setAptFilter] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const visits = CLIENT_VISITS
    .filter((v) => {
      const q = search.toLowerCase();
      const matchSearch =
        v.clientName.toLowerCase().includes(q) ||
        v.apartmentName.toLowerCase().includes(q) ||
        v.clientPhone.includes(q);
      const matchFeedback = feedbackFilter === "all" || v.feedback === feedbackFilter;
      const matchSP = salespersonFilter === "all" || v.salespersonId === salespersonFilter;
      const matchApt = aptFilter === "all" || v.apartmentId === aptFilter;
      return matchSearch && matchFeedback && matchSP && matchApt;
    })
    .sort((a, b) => b.visitDate.localeCompare(a.visitDate));

  const totalVisits = CLIENT_VISITS.length;
  const interested = CLIENT_VISITS.filter(v => v.feedback === "interested" || v.feedback === "negotiating").length;
  const followUps = CLIENT_VISITS.filter(v => v.followUpRequested).length;
  const converted = CLIENT_VISITS.filter(v => v.statusAfterVisit === "booked").length;

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#000080]">Clients &amp; Visits</h2>
          <p className="text-sm text-slate-500">All client visit records with feedback and follow-up tracking</p>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Visits", value: totalVisits },
          { label: "Interested / Negotiating", value: interested },
          { label: "Follow-ups Pending", value: followUps },
          { label: "Converted to Sale", value: converted },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-xl border border-slate-200 px-4 py-3">
            <div className="text-2xl font-extrabold text-[#000080]">{k.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap gap-2 items-center">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search client, phone, apartment…"
          className="flex-1 min-w-[180px] px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#000080]"
        />
        <select
          value={feedbackFilter}
          onChange={(e) => setFeedbackFilter(e.target.value as VisitFeedback | "all")}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#000080]"
        >
          <option value="all">All Feedback</option>
          <option value="interested">Interested</option>
          <option value="negotiating">Negotiating</option>
          <option value="follow_up_required">Follow-up Required</option>
          <option value="not_interested">Not Interested</option>
        </select>
        <select
          value={salespersonFilter}
          onChange={(e) => setSalespersonFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#000080]"
        >
          <option value="all">All Salespersons</option>
          {RE_SALESPEOPLE.map((sp) => (
            <option key={sp.id} value={sp.id}>{sp.name}</option>
          ))}
        </select>
        <select
          value={aptFilter}
          onChange={(e) => setAptFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#000080]"
        >
          <option value="all">All Apartments</option>
          {APARTMENT_UNITS.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
        <span className="text-xs text-slate-400 ml-auto">{visits.length} record(s)</span>
      </div>

      {/* Visit Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#000080] text-white text-xs uppercase tracking-wide">
                <th className="px-4 py-3 text-left font-semibold">Client</th>
                <th className="px-4 py-3 text-left font-semibold">Apartment</th>
                <th className="px-4 py-3 text-left font-semibold">Salesperson</th>
                <th className="px-4 py-3 text-left font-semibold">Date</th>
                <th className="px-4 py-3 text-left font-semibold">Feedback</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
                <th className="px-4 py-3 text-left font-semibold">Follow-up</th>
                <th className="px-4 py-3 text-left font-semibold w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visits.map((v) => (
                <React.Fragment key={v.id}>
                  <tr
                    onClick={() => setExpanded(expanded === v.id ? null : v.id)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{v.clientName}</div>
                      <div className="text-xs text-slate-400">{v.clientPhone}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700 text-xs">{v.apartmentName}</td>
                    <td className="px-4 py-3 text-slate-600 text-xs">{v.salespersonName}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">{v.visitDate}</td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "text-[10px] font-semibold px-2 py-0.5 rounded border uppercase tracking-wide",
                        FEEDBACK_STYLE[v.feedback]
                      )}>
                        {FEEDBACK_LABEL[v.feedback]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "text-[10px] font-semibold px-2 py-0.5 rounded uppercase tracking-wide",
                        STATUS_STYLE[v.statusAfterVisit]
                      )}>
                        {STATUS_LABEL[v.statusAfterVisit]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {v.followUpRequested && v.followUpDate
                        ? <span className="font-medium text-[#000080]">{v.followUpDate}</span>
                        : <span className="text-slate-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3 text-slate-300 text-xs">
                      {expanded === v.id ? "▲" : "▼"}
                    </td>
                  </tr>

                  {/* Expanded detail row */}
                  {expanded === v.id && (
                    <tr className="bg-slate-50">
                      <td colSpan={8} className="px-4 py-3">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600">
                          <div>
                            <div className="font-semibold text-slate-500 uppercase tracking-wide text-[10px] mb-1">Visit Notes</div>
                            <p className="text-slate-700">{v.notes || "—"}</p>
                          </div>
                          <div>
                            <div className="font-semibold text-slate-500 uppercase tracking-wide text-[10px] mb-1">Liked / Disliked</div>
                            {v.liked && <p className="text-slate-700"><span className="font-medium">Liked:</span> {v.liked}</p>}
                            {v.disliked && <p className="text-slate-700 mt-0.5"><span className="font-medium">Disliked:</span> {v.disliked}</p>}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-500 uppercase tracking-wide text-[10px] mb-1">Budget / Next Steps</div>
                            {v.budgetFeedback && <p className="text-slate-700"><span className="font-medium">Budget:</span> {v.budgetFeedback}</p>}
                            {v.followUpDate && <p className="text-[#000080] font-medium mt-0.5">Follow-up scheduled: {v.followUpDate}</p>}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}

              {visits.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-slate-400 text-sm">
                    No visit records match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { Send, CheckCircle, ThumbsUp, ThumbsDown, User, Phone } from "lucide-react";
import { APARTMENT_UNITS, FEEDBACK_FORMS } from "../../data/realEstateMockData";
import { cn } from "../../lib/utils";

const INTEREST_LABELS: Record<string, string> = {
  very_interested: "Very Interested",
  somewhat_interested: "Somewhat Interested",
  not_interested: "Not Interested",
};

const INTEREST_STYLE: Record<string, string> = {
  very_interested: "border-emerald-500 bg-emerald-50 text-emerald-700",
  somewhat_interested: "border-amber-400 bg-amber-50 text-amber-700",
  not_interested: "border-red-400 bg-red-50 text-red-600",
};

type InterestLevel = "very_interested" | "somewhat_interested" | "not_interested";

const defaultForm = {
  clientName: "",
  clientPhone: "",
  visitDate: new Date().toISOString().split("T")[0],
  apartmentId: "",
  liked: "",
  disliked: "",
  interestLevel: "somewhat_interested" as InterestLevel,
  budgetFeedback: "",
  followUpRequested: false,
};

export default function REFeedbackForm() {
  const [form, setForm] = useState(defaultForm);
  const [submitted, setSubmitted] = useState(false);
  const [tab, setTab] = useState<"form" | "submissions">("form");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.clientName || !form.clientPhone || !form.apartmentId) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(defaultForm);
    setSubmitted(false);
  };

  const fieldClass = "w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#000080] bg-white";
  const labelClass = "block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1";

  return (
    <div className="p-6 space-y-5 animate-fade-in bg-slate-50 min-h-full">

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#000080]">Client Feedback Form</h2>
          <p className="text-sm text-slate-500">Collect client feedback after property visits</p>
        </div>
        <div className="flex border border-slate-200 rounded-lg overflow-hidden bg-white">
          <button
            onClick={() => setTab("form")}
            className={cn("px-4 py-2 text-xs font-semibold transition-colors", tab === "form" ? "bg-[#000080] text-white" : "text-slate-600 hover:bg-slate-50")}
          >
            New Submission
          </button>
          <button
            onClick={() => setTab("submissions")}
            className={cn("px-4 py-2 text-xs font-semibold transition-colors border-l border-slate-200", tab === "submissions" ? "bg-[#000080] text-white" : "text-slate-600 hover:bg-slate-50")}
          >
            View Submissions ({FEEDBACK_FORMS.length})
          </button>
        </div>
      </div>

      {/* FORM TAB */}
      {tab === "form" && (
        <div className="max-w-2xl">
          {submitted ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={24} className="text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">Feedback Submitted</h3>
              <p className="text-sm text-slate-500 mb-5">
                Thank you, <span className="font-semibold">{form.clientName}</span>. Our team will be in touch shortly.
              </p>
              <button
                onClick={handleReset}
                className="px-5 py-2 bg-[#000080] text-white rounded-lg text-sm font-semibold hover:bg-blue-900 transition-colors"
              >
                Submit Another
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">

              {/* Form Header (no gradient — clean navy bar) */}
              <div className="bg-[#000080] px-5 py-4 rounded-t-xl">
                <h3 className="text-base font-bold text-white">Shrestha Real Estate</h3>
                <p className="text-xs text-blue-200">Property Visit Feedback</p>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-5">

                {/* Section: Client Details */}
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-1">
                    Client Information
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input
                        required
                        value={form.clientName}
                        onChange={e => setForm(f => ({ ...f, clientName: e.target.value }))}
                        placeholder="Full name"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Phone Number *</label>
                      <input
                        required
                        value={form.clientPhone}
                        onChange={e => setForm(f => ({ ...f, clientPhone: e.target.value }))}
                        placeholder="+977 98XXXXXXXX"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Visit Date *</label>
                      <input
                        type="date"
                        value={form.visitDate}
                        onChange={e => setForm(f => ({ ...f, visitDate: e.target.value }))}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Apartment Visited *</label>
                      <select
                        required
                        value={form.apartmentId}
                        onChange={e => setForm(f => ({ ...f, apartmentId: e.target.value }))}
                        className={fieldClass}
                      >
                        <option value="">Select apartment…</option>
                        {APARTMENT_UNITS.map(a => (
                          <option key={a.id} value={a.id}>{a.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section: Feedback */}
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-1">
                    Visit Feedback
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className={labelClass}>What did you like?</label>
                      <textarea
                        value={form.liked}
                        onChange={e => setForm(f => ({ ...f, liked: e.target.value }))}
                        rows={2}
                        placeholder="Location, layout, amenities, construction quality…"
                        className={fieldClass + " resize-none"}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>What could be improved?</label>
                      <textarea
                        value={form.disliked}
                        onChange={e => setForm(f => ({ ...f, disliked: e.target.value }))}
                        rows={2}
                        placeholder="Price, size, finishing, parking…"
                        className={fieldClass + " resize-none"}
                      />
                    </div>
                  </div>
                </div>

                {/* Section: Interest + Budget */}
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-1">
                    Purchase Intent
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className={labelClass}>Interest Level</label>
                      <div className="flex gap-2 flex-wrap">
                        {(["very_interested", "somewhat_interested", "not_interested"] as InterestLevel[]).map((lvl) => (
                          <button
                            type="button"
                            key={lvl}
                            onClick={() => setForm(f => ({ ...f, interestLevel: lvl }))}
                            className={cn(
                              "px-4 py-2 rounded-lg text-xs font-semibold border transition-all",
                              form.interestLevel === lvl
                                ? INTEREST_STYLE[lvl]
                                : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                            )}
                          >
                            {INTEREST_LABELS[lvl]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>Budget Range (optional)</label>
                        <input
                          value={form.budgetFeedback}
                          onChange={e => setForm(f => ({ ...f, budgetFeedback: e.target.value }))}
                          placeholder="e.g. NPR 1–1.5 Cr"
                          className={fieldClass}
                        />
                      </div>
                      <div className="flex items-end pb-0.5">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <button
                            type="button"
                            onClick={() => setForm(f => ({ ...f, followUpRequested: !f.followUpRequested }))}
                            className={cn(
                              "w-10 h-5 rounded-full relative transition-colors border",
                              form.followUpRequested
                                ? "bg-[#000080] border-[#000080]"
                                : "bg-slate-200 border-slate-200"
                            )}
                          >
                            <span className={cn(
                              "absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all",
                              form.followUpRequested ? "left-5" : "left-0.5"
                            )} />
                          </button>
                          <span className="text-sm text-slate-600">Request a follow-up call</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#000080] text-white rounded-lg font-semibold text-sm hover:bg-blue-900 transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={14} />
                  Submit Feedback
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* SUBMISSIONS TAB */}
      {tab === "submissions" && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#000080] text-white text-xs uppercase tracking-wide">
                  <th className="px-4 py-3 text-left font-semibold">Client</th>
                  <th className="px-4 py-3 text-left font-semibold">Apartment</th>
                  <th className="px-4 py-3 text-left font-semibold">Visit Date</th>
                  <th className="px-4 py-3 text-left font-semibold">Interest</th>
                  <th className="px-4 py-3 text-left font-semibold">Liked</th>
                  <th className="px-4 py-3 text-left font-semibold">Disliked</th>
                  <th className="px-4 py-3 text-left font-semibold">Budget</th>
                  <th className="px-4 py-3 text-center font-semibold">Follow-up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FEEDBACK_FORMS.map((fb) => (
                  <tr key={fb.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{fb.clientName}</div>
                      <div className="text-xs text-slate-400">{fb.clientPhone}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">{fb.apartmentName}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{fb.visitDate}</td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "text-[10px] font-semibold px-2 py-0.5 rounded border uppercase tracking-wide",
                        INTEREST_STYLE[fb.interestLevel]
                      )}>
                        {INTEREST_LABELS[fb.interestLevel]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 max-w-[160px] truncate">{fb.liked}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 max-w-[160px] truncate">{fb.disliked}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{fb.budgetFeedback || "—"}</td>
                    <td className="px-4 py-3 text-center">
                      {fb.followUpRequested
                        ? <span className="text-[10px] font-bold text-[#000080] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">Yes</span>
                        : <span className="text-slate-300 text-xs">—</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

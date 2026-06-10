import React, { useState } from "react";
import { Building2, Bell, Shield, Palette, Zap, User, ChevronRight, Check } from "lucide-react";
import { cn } from "../../lib/utils";

const SECTIONS = [
  { id: "company", label: "Company Branding", icon: Building2 },
  { id: "roles", label: "Role Management", icon: Shield },
  { id: "notifications", label: "Notification Settings", icon: Bell },
  { id: "ai", label: "AI Settings", icon: Zap },
  { id: "theme", label: "Theme & Display", icon: Palette },
];

export default function Settings() {
  const [active, setActive] = useState("company");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 animate-fade-in">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900">Settings</h2>
        <p className="text-sm text-muted mt-0.5">Configure BusinessSphere for the Shrestha Group</p>
      </div>

      <div className="flex gap-6">
        {/* Settings sidebar */}
        <div className="w-52 flex-shrink-0">
          <nav className="space-y-1">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left",
                    active === s.id
                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                      : "text-muted hover:bg-slate-50 hover:text-slate-700"
                  )}
                >
                  <Icon size={15} />
                  {s.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Settings content */}
        <div className="flex-1 min-w-0">
          {active === "company" && (
            <div className="card p-6 space-y-5 max-w-lg">
              <div className="section-title">Company Branding</div>
              <div>
                <label className="label">Group Name</label>
                <input defaultValue="Shrestha Group" className="input text-sm" />
              </div>
              <div>
                <label className="label">Owner Name</label>
                <input defaultValue="Mr. Rabindra Shrestha" className="input text-sm" />
              </div>
              <div>
                <label className="label">Group Manager</label>
                <input defaultValue="Adarsha Shrestha" className="input text-sm" />
              </div>
              <div>
                <label className="label">Headquarters</label>
                <input defaultValue="Kathmandu, Nepal" className="input text-sm" />
              </div>
              <div>
                <label className="label">Fiscal Year Start</label>
                <select className="input text-sm">
                  <option>Shrawan (July)</option>
                  <option>January</option>
                  <option>April</option>
                </select>
              </div>
              <div>
                <label className="label">Default Currency</label>
                <select className="input text-sm">
                  <option>NPR — Nepalese Rupee</option>
                  <option>USD — US Dollar</option>
                  <option>INR — Indian Rupee</option>
                </select>
              </div>
              <button onClick={handleSave} className="btn-primary py-2.5 px-6 flex items-center gap-2">
                {saved ? <><Check size={14} /> Saved!</> : "Save Changes"}
              </button>
            </div>
          )}

          {active === "roles" && (
            <div className="card p-6 max-w-2xl">
              <div className="section-title mb-1">Role Management</div>
              <div className="text-xs text-muted mb-5">Configure access levels for each role in the hierarchy</div>
              <div className="space-y-4">
                {[
                  { role: "Owner", name: "Rabindra Shrestha", perms: ["View All", "Full Reports", "AI Briefings", "Export Data"], color: "bg-amber-100 text-amber-700" },
                  { role: "Group Manager", name: "Adarsha Shrestha", perms: ["View All Businesses", "Approve Entries", "View Reports", "WhatsApp Alerts"], color: "bg-violet-100 text-violet-700" },
                  { role: "Business Manager", name: "Per Business Unit", perms: ["Own Business Data", "Staff Management", "Task Management", "Sales Approval"], color: "bg-blue-100 text-blue-700" },
                  { role: "Staff", name: "Sales / Operations", perms: ["Data Entry", "Own Attendance", "Task Updates"], color: "bg-emerald-100 text-emerald-700" },
                ].map((r) => (
                  <div key={r.role} className="p-4 rounded-xl border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full", r.color)}>{r.role}</span>
                        <span className="text-xs text-muted">{r.name}</span>
                      </div>
                      <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">Edit</button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {r.perms.map((p) => (
                        <span key={p} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{p}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === "notifications" && (
            <div className="card p-6 max-w-lg space-y-5">
              <div className="section-title">Notification Settings</div>
              {[
                { label: "Daily Summary Notifications", desc: "Receive a daily group summary each morning", enabled: true },
                { label: "Target Achievement Alerts", desc: "Notify when a business hits its monthly target", enabled: true },
                { label: "Risk Alerts", desc: "Notify when AI detects a high-impact risk", enabled: true },
                { label: "Missed Entry Reminders", desc: "Alert when staff haven't submitted daily data", enabled: true },
                { label: "Manager Approval Requests", desc: "Notify when sales entries need approval", enabled: false },
                { label: "Weekly Digest", desc: "Summary of the week every Monday morning", enabled: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-slate-800">{item.label}</div>
                    <div className="text-xs text-muted mt-0.5">{item.desc}</div>
                  </div>
                  <div className={cn(
                    "relative w-10 h-5 rounded-full transition-colors cursor-pointer flex-shrink-0",
                    item.enabled ? "bg-blue-600" : "bg-slate-200"
                  )}>
                    <div className={cn(
                      "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all",
                      item.enabled ? "left-5" : "left-0.5"
                    )} />
                  </div>
                </div>
              ))}
              <button onClick={handleSave} className="btn-primary py-2.5 px-6 flex items-center gap-2 mt-4">
                {saved ? <><Check size={14} /> Saved!</> : "Save Preferences"}
              </button>
            </div>
          )}

          {active === "ai" && (
            <div className="card p-6 max-w-lg space-y-5">
              <div className="section-title">AI Settings</div>
              <div>
                <label className="label">AI Briefing Frequency</label>
                <select className="input text-sm">
                  <option>Daily (07:00 AM)</option>
                  <option>Weekly (Monday)</option>
                  <option>Manual Only</option>
                </select>
              </div>
              <div>
                <label className="label">Risk Detection Sensitivity</label>
                <select className="input text-sm">
                  <option>High — Alert on all risks</option>
                  <option>Medium — Alert on significant risks</option>
                  <option>Low — Alert on critical risks only</option>
                </select>
              </div>
              <div>
                <label className="label">Prediction Horizon</label>
                <select className="input text-sm">
                  <option>Next month</option>
                  <option>Next quarter</option>
                  <option>Next 6 months</option>
                </select>
              </div>
              {[
                { label: "AI Opportunity Detection", enabled: true },
                { label: "Automatic Executive Briefings", enabled: true },
                { label: "Predictive Revenue Forecasting", enabled: true },
                { label: "Staff Performance AI Analysis", enabled: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">{item.label}</span>
                  <div className={cn(
                    "relative w-10 h-5 rounded-full transition-colors cursor-pointer",
                    item.enabled ? "bg-blue-600" : "bg-slate-200"
                  )}>
                    <div className={cn(
                      "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all",
                      item.enabled ? "left-5" : "left-0.5"
                    )} />
                  </div>
                </div>
              ))}
              <button onClick={handleSave} className="btn-primary py-2.5 px-6 flex items-center gap-2 mt-2">
                {saved ? <><Check size={14} /> Saved!</> : "Save Settings"}
              </button>
            </div>
          )}

          {active === "theme" && (
            <div className="card p-6 max-w-lg space-y-5">
              <div className="section-title">Theme & Display</div>
              <div>
                <label className="label">Colour Mode</label>
                <div className="flex gap-3 mt-2">
                  {["Light", "Dark", "System"].map((mode) => (
                    <button
                      key={mode}
                      className={cn(
                        "flex-1 py-2 text-sm font-medium rounded-lg border transition-all",
                        mode === "Light" ? "border-blue-500 bg-blue-50 text-blue-700" : "border-border text-muted hover:bg-slate-50"
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Accent Colour</label>
                <div className="flex gap-2 mt-2">
                  {["#2563EB", "#7C3AED", "#059669", "#D97706", "#DB2777", "#0891B2"].map((color) => (
                    <button
                      key={color}
                      className={cn("w-8 h-8 rounded-full border-2 transition-all", color === "#2563EB" ? "border-slate-800 scale-110" : "border-transparent")}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Sidebar Width</label>
                <select className="input text-sm">
                  <option>Compact</option>
                  <option>Default</option>
                  <option>Wide</option>
                </select>
              </div>
              <div>
                <label className="label">Date Format</label>
                <select className="input text-sm">
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
              <button onClick={handleSave} className="btn-primary py-2.5 px-6 flex items-center gap-2">
                {saved ? <><Check size={14} /> Saved!</> : "Apply Theme"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

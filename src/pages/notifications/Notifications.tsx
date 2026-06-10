import React from "react";
import { Bell, CheckCheck, AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { cn } from "../../lib/utils";

const ICON_MAP = {
  warning: <AlertTriangle size={14} className="text-amber-500" />,
  success: <CheckCircle2 size={14} className="text-emerald-500" />,
  info: <Info size={14} className="text-blue-500" />,
  danger: <XCircle size={14} className="text-red-500" />,
};

const BG_MAP = {
  warning: "bg-amber-50 border-amber-100",
  success: "bg-emerald-50 border-emerald-100",
  info: "bg-blue-50 border-blue-100",
  danger: "bg-red-50 border-red-100",
};

export default function Notifications() {
  const { notifications, markNotificationRead, markAllRead } = useAppStore();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="p-6 space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Notifications</h2>
          <p className="text-sm text-muted mt-0.5">{unread} unread · {notifications.length} total</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium">
            <CheckCheck size={14} />
            Mark all read
          </button>
        )}
      </div>

      <div className="max-w-2xl space-y-2">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => markNotificationRead(n.id)}
            className={cn(
              "p-4 rounded-xl border cursor-pointer transition-all hover:shadow-card",
              n.read ? "bg-white border-border" : BG_MAP[n.type]
            )}
          >
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-card mt-0.5">
                {ICON_MAP[n.type]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("text-sm font-medium", n.read ? "text-slate-700" : "text-slate-900")}>
                    {n.title}
                  </span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] text-muted">{n.time}</span>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                  </div>
                </div>
                <p className="text-xs text-muted mt-0.5 leading-relaxed">{n.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

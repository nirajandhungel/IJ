import React from "react";
import { Monitor } from "lucide-react";

export default function HotelBanner() {
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-900 mb-5">
      <Monitor size={18} className="flex-shrink-0 text-amber-600" />
      <div>
        <span className="font-bold">Executive View</span>
        <span className="text-amber-700"> — Synced from Hotel PMS · Read-only monitoring</span>
      </div>
    </div>
  );
}

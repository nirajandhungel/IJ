import React from "react";
import { cn, riskColor } from "../../lib/utils";
import type { RiskLevel } from "../../types";

interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  size?: "sm" | "md";
}

export default function RiskBadge({ level, score, size = "sm" }: RiskBadgeProps) {
  return (
    <span className={cn(
      "font-bold uppercase border rounded-full inline-flex items-center gap-1",
      riskColor(level),
      size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1"
    )}>
      {level}
      {score !== undefined && <span className="opacity-75">· {score}</span>}
    </span>
  );
}

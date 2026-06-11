import React from "react";
import type { AIInsight } from "../../types";
import { impactColor, insightIcon } from "../../lib/utils";
import { cn } from "../../lib/utils";

interface AIInsightCardProps {
  insight: AIInsight;
  onClick?: () => void;
}

export default function AIInsightCard({ insight, onClick }: AIInsightCardProps) {
  return (
    <div
      className={cn("border rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow", impactColor(insight.impact))}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl">{insightIcon(insight.type)}</span>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm text-slate-900">{insight.title}</div>
          <div className="text-xs text-slate-600 mt-1 leading-relaxed">{insight.description}</div>
          <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-500">
            <span className="font-semibold">{insight.businessName}</span>
            <span>·</span>
            <span>{insight.createdAt}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

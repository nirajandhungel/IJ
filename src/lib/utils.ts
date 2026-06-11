export function fmt(n: number, compact = false): string {
  if (compact) {
    if (n >= 10000000) return `${(n / 10000000).toFixed(1)}Cr`;
    if (n >= 100000) return `${(n / 100000).toFixed(1)}L`;
    if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
    return n.toString();
  }
  return new Intl.NumberFormat("en-IN").format(n);
}

export function fmtNPR(n: number, compact = false): string {
  return `NPR ${fmt(n, compact)}`;
}

export function pct(value: number, total: number): number {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function growthColor(g: number): string {
  return g >= 0 ? "text-emerald-600" : "text-red-500";
}

export function growthBadge(g: number): string {
  return g >= 0 ? "badge-green" : "badge-red";
}

export function statusColor(s: string): string {
  const map: Record<string, string> = {
    present: "bg-emerald-500",
    absent: "bg-red-500",
    late: "bg-amber-500",
    "half-day": "bg-sky-400",
    active: "bg-emerald-500",
    leave: "bg-amber-500",
    inactive: "bg-slate-400",
    approved: "bg-emerald-500",
    pending: "bg-amber-500",
    rejected: "bg-red-500",
  };
  return map[s] ?? "bg-slate-400";
}

export function priorityColor(p: string): string {
  const map: Record<string, string> = {
    high: "text-red-600 bg-red-50",
    medium: "text-amber-600 bg-amber-50",
    low: "text-slate-500 bg-slate-100",
  };
  return map[p] ?? "text-slate-500 bg-slate-100";
}

export function impactColor(i: string): string {
  const map: Record<string, string> = {
    high: "text-red-600 bg-red-50 border-red-200",
    medium: "text-amber-600 bg-amber-50 border-amber-200",
    low: "text-slate-500 bg-slate-50 border-slate-200",
  };
  return map[i] ?? "text-slate-500 bg-slate-50 border-slate-200";
}

export function roleLabel(role: string): string {
  const map: Record<string, string> = {
    owner: "Owner",
    gm: "Group Manager",
    manager: "Business Manager",
    salesperson: "Sales Representative",
    staff: "Operations Manager",
  };
  return map[role] ?? role;
}

export function riskColor(level: string): string {
  const map: Record<string, string> = {
    low: "bg-emerald-100 text-emerald-700 border-emerald-200",
    medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    high: "bg-orange-100 text-orange-800 border-orange-200",
    critical: "bg-red-100 text-red-800 border-red-200",
  };
  return map[level] ?? "bg-slate-100 text-slate-600 border-slate-200";
}

export function agingBucketColor(bucket: string): string {
  const map: Record<string, string> = {
    current: "bg-emerald-50 border-emerald-200 text-emerald-800",
    "1-30": "bg-yellow-50 border-yellow-200 text-yellow-800",
    "31-60": "bg-orange-50 border-orange-200 text-orange-800",
    "61-90": "bg-red-50 border-red-200 text-red-800",
    "90+": "bg-red-950/10 border-red-300 text-red-950",
  };
  return map[bucket] ?? "bg-slate-50 border-slate-200 text-slate-800";
}

export function businessTypeLabel(type: string): string {
  const map: Record<string, string> = {
    laboratory: "Laboratory",
    factory: "Factory",
    apartment: "Apartments",
    hotel: "Hotel",
  };
  return map[type] ?? type;
}

export function taskTypeLabel(type: string): string {
  return type.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function insightIcon(type: string): string {
  const map: Record<string, string> = {
    opportunity: "💡",
    risk: "⚠️",
    prediction: "📈",
    summary: "📋",
  };
  return map[type] ?? "🔍";
}

export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

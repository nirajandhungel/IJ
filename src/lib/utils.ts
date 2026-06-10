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
    staff: "Staff",
  };
  return map[role] ?? role;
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

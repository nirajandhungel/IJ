import type { Role, Page } from "../types";

export interface RoleProfile {
  role: Role;
  userId: string;
  name: string;
  title: string;
  businessId: string;
  salespersonId?: string;
  color: string;
}

export const ROLE_PROFILES: RoleProfile[] = [
  { role: "owner", userId: "u-owner", name: "Rabindra Shrestha", title: "Owner / CEO", businessId: "b1", color: "bg-amber-500" },
  { role: "gm", userId: "u-gm", name: "Adarsha Shrestha", title: "Group Manager", businessId: "b1", color: "bg-violet-500" },
  { role: "manager", userId: "m1", name: "Dr. Sarah Chen", title: "Lab Manager / HR", businessId: "b1", color: "bg-blue-500" },
  { role: "salesperson", userId: "sp1", name: "Hari Bhandari", title: "Sales Representative", businessId: "b1", salespersonId: "sp1", color: "bg-emerald-500" },
  { role: "staff", userId: "m2", name: "Rajesh Thapa", title: "Factory Manager", businessId: "b2", color: "bg-orange-500" },
  { role: "staff", userId: "m3", name: "Anita Sharma", title: "Apartment Manager", businessId: "b3", color: "bg-teal-500" },
];

export function getProfileForRole(role: Role, businessId?: string): RoleProfile {
  if (role === "staff" && businessId) {
    return ROLE_PROFILES.find((p) => p.role === "staff" && p.businessId === businessId)
      ?? ROLE_PROFILES.find((p) => p.role === "staff")!;
  }
  return ROLE_PROFILES.find((p) => p.role === role) ?? ROLE_PROFILES[0];
}

export function getDefaultPageForRole(role: Role): Page {
  if (role === "manager") return "manager-dashboard";
  if (role === "salesperson") return "salesperson-dashboard";
  if (role === "staff") return "staff-dashboard";
  return "dashboard";
}

export function getNavForRole(role: Role, businessId: string): { showPortfolio: boolean; showBusinesses: string[]; showOps: string[]; showIntel: boolean } {
  switch (role) {
    case "owner":
    case "gm":
      return { showPortfolio: true, showBusinesses: ["b1", "b2", "b3", "b4"], showOps: ["ops-tasks", "ops-whatsapp", "ops-notifications", "ops-dataentry"], showIntel: true };
    case "manager":
      return { showPortfolio: false, showBusinesses: ["b1"], showOps: ["ops-tasks", "ops-whatsapp", "ops-notifications", "ops-dataentry"], showIntel: false };
    case "salesperson":
      return { showPortfolio: false, showBusinesses: ["b1"], showOps: ["ops-tasks"], showIntel: false };
    case "staff":
      return { showPortfolio: false, showBusinesses: [businessId], showOps: ["ops-tasks", "ops-dataentry"], showIntel: false };
    default:
      return { showPortfolio: true, showBusinesses: ["b1", "b2", "b3", "b4"], showOps: [], showIntel: true };
  }
}

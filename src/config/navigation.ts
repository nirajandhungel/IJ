import type { Page, BusinessType } from "../types";
import {
  LayoutDashboard, TestTube, Factory, Building, Hotel,
  CheckSquare, MessageCircle, Bell, Sparkles, FileText, Settings,
  BarChart3, Users, Target, ClipboardList, Wallet, AlertTriangle,
  Home, Wrench, Package, ShoppingCart, TrendingUp, BedDouble,
  DollarSign, UserCheck, Receipt, ClipboardCheck, MessageSquare, Users2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  id: Page;
  label: string;
  icon?: LucideIcon;
  businessType?: BusinessType;
  readOnly?: boolean;
}

export interface NavGroup {
  id: string;
  label: string;
  icon: LucideIcon;
  items: NavItem[];
  collapsible?: boolean;
}

export const PAGE_TITLES: Record<Page, string> = {
  dashboard: "Portfolio Dashboard",
  "manager-dashboard": "Lab Manager Dashboard",
  "salesperson-dashboard": "My Sales Dashboard",
  "staff-dashboard": "Operations Dashboard",
  "lab-overview": "Laboratory — Overview",
  "lab-sales": "Laboratory — Sales",
  "lab-collections": "Laboratory — Collections",
  "lab-aging": "Laboratory — Aging Report",
  "lab-clients": "Laboratory — Clients",
  "lab-team": "Laboratory — Sales Team",
  "lab-targets": "Laboratory — Targets",
  "lab-tasks": "Laboratory — Tasks",
  "lab-reports": "Laboratory — Reports",
  "factory-overview": "Factory — Overview",
  "factory-production": "Factory — Production",
  "factory-revenue": "Factory — Revenue",
  "factory-collections": "Factory — Collections",
  "factory-inventory": "Factory — Inventory",
  "factory-orders": "Factory — Orders",
  "factory-targets": "Factory — Targets",
  "factory-tasks": "Factory — Tasks",
  "factory-reports": "Factory — Reports",
  "factory-salespersons": "Factory — Salesperson Analytics",
  "apartment-overview": "Real Estate — Dashboard",
  "apartment-properties": "Real Estate — Properties",
  "apartment-sales": "Real Estate — Sales",
  "apartment-clients": "Real Estate — Clients & Visits",
  "apartment-payments": "Real Estate — Payments & Installments",
  "apartment-team": "Real Estate — Sales Team",
  "apartment-expenses": "Real Estate — Expenses",
  "apartment-tasks": "Real Estate — Tasks",
  "apartment-reports": "Real Estate — Reports",
  "apartment-feedback": "Real Estate — Client Feedback Form",
  "hotel-overview": "Hotel — Executive Overview",
  "hotel-revenue": "Hotel — Revenue Report",
  "hotel-occupancy": "Hotel — Occupancy Report",
  "hotel-departments": "Hotel — Department Performance",
  "hotel-tasks": "Hotel — Tasks",
  "hotel-reports": "Hotel — Management Reports",
  "ops-tasks": "Task Management",
  "ops-whatsapp": "WhatsApp Automation",
  "ops-notifications": "Notifications",
  "ops-dataentry": "Data Entry Centre",
  "intel-ai": "AI Assistant",
  "intel-reports": "Intelligence Reports",
  settings: "Settings",
};

export const LAB_NAV: NavItem[] = [
  { id: "lab-overview", label: "Overview", icon: BarChart3, businessType: "laboratory" },
  { id: "lab-sales", label: "Sales", icon: TrendingUp, businessType: "laboratory" },
  { id: "lab-collections", label: "Collections", icon: Wallet, businessType: "laboratory" },
  { id: "lab-aging", label: "Aging Report", icon: AlertTriangle, businessType: "laboratory" },
  { id: "lab-clients", label: "Clients", icon: Users, businessType: "laboratory" },
  { id: "lab-team", label: "Sales Team", icon: Users, businessType: "laboratory" },
  { id: "lab-targets", label: "Targets", icon: Target, businessType: "laboratory" },
  { id: "lab-tasks", label: "Tasks", icon: ClipboardList, businessType: "laboratory" },
  { id: "lab-reports", label: "Reports", icon: FileText, businessType: "laboratory" },
];

export const FACTORY_NAV: NavItem[] = [
  { id: "factory-overview", label: "Overview", icon: BarChart3, businessType: "factory" },
  { id: "factory-production", label: "Production", icon: Factory, businessType: "factory" },
  { id: "factory-inventory", label: "Inventory", icon: Package, businessType: "factory" },
  { id: "factory-orders", label: "Orders", icon: ShoppingCart, businessType: "factory" },
  { id: "factory-revenue", label: "Revenue", icon: TrendingUp, businessType: "factory" },
  { id: "factory-collections", label: "Collections", icon: Wallet, businessType: "factory" },
  { id: "factory-salespersons", label: "Salespersons", icon: Users2, businessType: "factory" },
  { id: "factory-targets", label: "Targets", icon: Target, businessType: "factory" },
  { id: "factory-tasks", label: "Tasks", icon: ClipboardList, businessType: "factory" },
  { id: "factory-reports", label: "Reports", icon: FileText, businessType: "factory" },
];

export const APARTMENT_NAV: NavItem[] = [
  { id: "apartment-overview", label: "Dashboard", icon: BarChart3, businessType: "apartment" },
  { id: "apartment-properties", label: "Properties", icon: Home, businessType: "apartment" },
  { id: "apartment-sales", label: "Sales", icon: DollarSign, businessType: "apartment" },
  { id: "apartment-clients", label: "Clients & Visits", icon: Users, businessType: "apartment" },
  { id: "apartment-payments", label: "Payments & Installments", icon: Wallet, businessType: "apartment" },
  { id: "apartment-team", label: "Sales Team", icon: UserCheck, businessType: "apartment" },
  { id: "apartment-expenses", label: "Expenses", icon: Receipt, businessType: "apartment" },
  { id: "apartment-tasks", label: "Tasks", icon: ClipboardList, businessType: "apartment" },
  { id: "apartment-reports", label: "Reports", icon: FileText, businessType: "apartment" },
  { id: "apartment-feedback", label: "Feedback Form", icon: MessageSquare, businessType: "apartment" },
];

export const HOTEL_NAV: NavItem[] = [
  { id: "hotel-overview", label: "Executive Overview", icon: BarChart3, businessType: "hotel", readOnly: true },
  { id: "hotel-occupancy", label: "Occupancy Report", icon: BedDouble, businessType: "hotel", readOnly: true },
  { id: "hotel-departments", label: "Department Performance", icon: Users, businessType: "hotel", readOnly: true },
  { id: "hotel-tasks", label: "Tasks", icon: ClipboardList, businessType: "hotel" },
  { id: "hotel-reports", label: "Management Reports", icon: FileText, businessType: "hotel", readOnly: true },
];

export const BUSINESS_NAV_GROUPS = [
  { id: "b1", label: "Laboratory", icon: TestTube, items: LAB_NAV },
  { id: "b2", label: "Factory", icon: Factory, items: FACTORY_NAV },
  { id: "b3", label: "Real Estate", icon: Building, items: APARTMENT_NAV },
  { id: "b4", label: "Hotel", icon: Hotel, items: HOTEL_NAV },
] as const;

export const SIDEBAR_NAV: NavGroup[] = [
  {
    id: "operations",
    label: "Operations",
    icon: CheckSquare,
    collapsible: true,
    items: [
      { id: "ops-dataentry", label: "Data Entry", icon: ClipboardList },
      { id: "ops-whatsapp", label: "WhatsApp Automation", icon: MessageCircle },
      { id: "ops-notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    id: "intelligence",
    label: "Intelligence",
    icon: Sparkles,
    collapsible: true,
    items: [
      { id: "intel-ai", label: "AI Assistant", icon: Sparkles },
      { id: "intel-reports", label: "Reports", icon: FileText },
    ],
  },
  {
    id: "system",
    label: "System",
    icon: Settings,
    collapsible: false,
    items: [{ id: "settings", label: "Settings", icon: Settings }],
  },
];

export function getBusinessIdFromPage(page: Page): string | null {
  if (page.startsWith("lab-")) return "b1";
  if (page.startsWith("factory-")) return "b2";
  if (page.startsWith("apartment-")) return "b3";
  if (page.startsWith("hotel-")) return "b4";
  return null;
}


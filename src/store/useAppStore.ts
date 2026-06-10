import { create } from "zustand";
import type { Role, Task, Notification, SalesEntry, Business, WhatsAppMessage } from "../types";
import { TASKS, NOTIFICATIONS, SALES_ENTRIES, BUSINESSES, WHATSAPP_MESSAGES } from "../data/mockData";

type Page =
  | "dashboard" | "businesses" | "business-detail"
  | "workforce" | "tasks" | "kpi" | "reports"
  | "ai" | "whatsapp" | "dataentry" | "notifications" | "settings";

interface AppStore {
  currentRole: Role;
  currentPage: Page;
  selectedBusinessId: string | null;
  sidebarOpen: boolean;
  commandOpen: boolean;
  tasks: Task[];
  notifications: Notification[];
  salesEntries: SalesEntry[];
  businesses: Business[];
  whatsappMessages: WhatsAppMessage[];
  unreadCount: number;

  setRole: (role: Role) => void;
  setPage: (page: Page, businessId?: string) => void;
  setSidebarOpen: (open: boolean) => void;
  setCommandOpen: (open: boolean) => void;
  updateTaskStatus: (id: string, status: Task["status"]) => void;
  addTask: (task: Task) => void;
  addSalesEntry: (entry: SalesEntry) => void;
  approveSalesEntry: (id: string) => void;
  rejectSalesEntry: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  updateBusinessData: (id: string, updates: Partial<Business>) => void;
  addWhatsAppMessage: (msg: WhatsAppMessage) => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  currentRole: "owner",
  currentPage: "dashboard",
  selectedBusinessId: null,
  sidebarOpen: true,
  commandOpen: false,
  tasks: TASKS,
  notifications: NOTIFICATIONS,
  salesEntries: SALES_ENTRIES,
  businesses: BUSINESSES,
  whatsappMessages: WHATSAPP_MESSAGES,
  unreadCount: NOTIFICATIONS.filter((n) => !n.read).length,

  setRole: (role) => set({ currentRole: role }),

  setPage: (page, businessId) =>
    set({ currentPage: page, selectedBusinessId: businessId ?? get().selectedBusinessId }),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setCommandOpen: (open) => set({ commandOpen: open }),

  updateTaskStatus: (id, status) =>
    set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, status } : t)) })),

  addTask: (task) => set((s) => ({ tasks: [task, ...s.tasks] })),

  addSalesEntry: (entry) => set((s) => ({ salesEntries: [entry, ...s.salesEntries] })),

  approveSalesEntry: (id) =>
    set((s) => ({ salesEntries: s.salesEntries.map((e) => (e.id === id ? { ...e, status: "approved" as const } : e)) })),

  rejectSalesEntry: (id) =>
    set((s) => ({ salesEntries: s.salesEntries.map((e) => (e.id === id ? { ...e, status: "rejected" as const } : e)) })),

  markNotificationRead: (id) =>
    set((s) => {
      const updated = s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
      return { notifications: updated, unreadCount: updated.filter((n) => !n.read).length };
    }),

  markAllRead: () =>
    set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })), unreadCount: 0 })),

  updateBusinessData: (id, updates) =>
    set((s) => ({
      businesses: s.businesses.map((b) => (b.id === id ? { ...b, ...updates } : b)),
    })),

  addWhatsAppMessage: (msg) =>
    set((s) => ({
      whatsappMessages: [msg, ...s.whatsappMessages],
    })),
}));

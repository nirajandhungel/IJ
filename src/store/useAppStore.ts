import { create } from "zustand";
import type { Role, Page, Task, Notification, Business, WhatsAppMessage, SalesEntry, CrmView, VisitReport, SalesDailyTask, TaskMessage } from "../types";
import { TASKS, NOTIFICATIONS, BUSINESSES, WHATSAPP_MESSAGES, SALES_DAILY_TASKS, VISIT_REPORTS, TASK_MESSAGES } from "../data/mockData";
import { getDefaultPageForRole, getProfileForRole, ROLE_PROFILES, type RoleProfile } from "../config/roles";

interface AppStore {
  currentRole: Role;
  currentUser: RoleProfile;
  assignedBusinessId: string;
  currentPage: Page;
  sidebarOpen: boolean;
  commandOpen: boolean;
  expandedBusiness: string | null;
  expandedGroups: Record<string, boolean>;
  tasks: Task[];
  notifications: Notification[];
  businesses: Business[];
  whatsappMessages: WhatsAppMessage[];
  salesEntries: SalesEntry[];
  unreadCount: number;
  crmView: CrmView;
  selectedClientId: string | null;
  dailyTasks: SalesDailyTask[];
  visitReports: VisitReport[];
  taskMessages: TaskMessage[];

  setRole: (role: Role, profileId?: string) => void;
  setPage: (page: Page) => void;
  setCrmView: (view: CrmView) => void;
  setSelectedClient: (id: string | null) => void;
  completeDailyTask: (id: string) => void;
  addVisitReport: (report: VisitReport) => void;
  setSidebarOpen: (open: boolean) => void;
  setCommandOpen: (open: boolean) => void;
  setExpandedBusiness: (id: string | null) => void;
  toggleGroup: (id: string) => void;
  updateTaskStatus: (id: string, status: Task["status"]) => void;
  addTask: (task: Task) => void;
  addSalesEntry: (entry: SalesEntry) => void;
  approveSalesEntry: (id: string) => void;
  rejectSalesEntry: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  updateBusinessData: (id: string, updates: Partial<Business>) => void;
  addWhatsAppMessage: (msg: WhatsAppMessage) => void;
  addTaskMessage: (msg: TaskMessage) => void;
}

const defaultProfile = getProfileForRole("owner");

export const useAppStore = create<AppStore>((set, get) => ({
  currentRole: "owner",
  currentUser: defaultProfile,
  assignedBusinessId: defaultProfile.businessId,
  currentPage: "dashboard",
  sidebarOpen: true,
  commandOpen: false,
  expandedBusiness: null,
  expandedGroups: { operations: true, intelligence: false, system: false },
  tasks: TASKS,
  notifications: NOTIFICATIONS,
  businesses: BUSINESSES,
  whatsappMessages: WHATSAPP_MESSAGES,
  salesEntries: [],
  unreadCount: NOTIFICATIONS.filter((n) => !n.read).length,
  crmView: "home",
  selectedClientId: null,
  dailyTasks: SALES_DAILY_TASKS,
  visitReports: VISIT_REPORTS,
  taskMessages: TASK_MESSAGES,

  setRole: (role, profileId) => {
    const profile = profileId
      ? ROLE_PROFILES.find((p) => p.userId === profileId) ?? getProfileForRole(role)
      : getProfileForRole(role);
    set({
      currentRole: role,
      currentUser: profile,
      assignedBusinessId: profile.businessId,
      currentPage: getDefaultPageForRole(role) as Page,
      expandedBusiness: profile.businessId,
      crmView: "home",
      selectedClientId: null,
    });
  },

  setPage: (page) => set({ currentPage: page, crmView: "home", selectedClientId: null }),
  setCrmView: (view) => set({ crmView: view }),
  setSelectedClient: (id) => set({ selectedClientId: id, crmView: id ? "client" : "clients" }),
  completeDailyTask: (id) =>
    set((s) => ({ dailyTasks: s.dailyTasks.map((t) => (t.id === id ? { ...t, completed: true } : t)) })),
  addVisitReport: (report) =>
    set((s) => ({ visitReports: [report, ...s.visitReports] })),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setCommandOpen: (open) => set({ commandOpen: open }),
  setExpandedBusiness: (id) => set({ expandedBusiness: id }),
  toggleGroup: (id) => set((s) => ({ expandedGroups: { ...s.expandedGroups, [id]: !s.expandedGroups[id] } })),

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
    set((s) => ({ businesses: s.businesses.map((b) => (b.id === id ? { ...b, ...updates } : b)) })),

  addWhatsAppMessage: (msg) =>
    set((s) => ({ whatsappMessages: [msg, ...s.whatsappMessages] })),

  addTaskMessage: (msg) =>
    set((s) => ({ taskMessages: [...s.taskMessages, msg] })),
}));

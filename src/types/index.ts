export type Role = "owner" | "gm" | "manager" | "staff";

export interface User {
  id: string;
  name: string;
  role: Role;
  avatar: string;
  businessId?: string;
}

export interface Business {
  id: string;
  name: string;
  type: string;
  icon: string;
  color: string;
  revenue: number;
  expenses: number;
  profit: number;
  staff: number;
  target: number;
  growth: number;
  managerId: string;
  managerName: string;
  city: string;
  established: number;
}

export interface Employee {
  id: string;
  name: string;
  phone?: string;
  role: string;
  businessId: string;
  businessName: string;
  avatar: string;
  performanceScore: number;
  attendanceRate: number;
  salary: number;
  department: string;
  joinDate: string;
  status: "active" | "leave" | "inactive";
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "inprogress" | "review" | "done";
  priority: "low" | "medium" | "high";
  assigneeId: string;
  assigneeName: string;
  businessId: string;
  businessName: string;
  dueDate: string;
  createdAt: string;
}

export interface SalesEntry {
  id: string;
  businessId: string;
  product: string;
  quantity: number;
  revenue: number;
  date: string;
  staffId: string;
  staffName: string;
  status: "pending" | "approved" | "rejected";
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  businessId: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: "present" | "absent" | "late" | "half-day";
}

export interface MonthlyData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface Notification {
  id: string;
  type: "warning" | "success" | "info" | "danger";
  title: string;
  message: string;
  time: string;
  read: boolean;
  businessId?: string;
}

export interface WhatsAppMessage {
  id: string;
  type: "daily_summary" | "weekly_report" | "reminder" | "alert" | "achievement";
  recipient: string;
  recipientRole: string;
  message: string;
  status: "delivered" | "read" | "sent";
  time: string;
  businessId?: string;
}

export interface AIInsight {
  id: string;
  type: "opportunity" | "risk" | "prediction" | "summary";
  title: string;
  description: string;
  businessId?: string;
  businessName?: string;
  impact: "high" | "medium" | "low";
  createdAt: string;
}

import type { Business, Employee, Task, SalesEntry, AttendanceRecord, MonthlyData, Notification, WhatsAppMessage, AIInsight } from "../types";

export const BUSINESSES: Business[] = [
  {
    id: "b1", name: "Everest Construction", type: "Construction", icon: "🏗️",
    color: "#2563EB", revenue: 4850000, expenses: 3120000, profit: 1730000,
    staff: 48, target: 5000000, growth: 12.4, managerId: "e1",
    managerName: "Binod Karmacharya", city: "Kathmandu", established: 2015,
  },
  {
    id: "b2", name: "Himalayan Trading", type: "Trading", icon: "📦",
    color: "#7C3AED", revenue: 3200000, expenses: 2100000, profit: 1100000,
    staff: 22, target: 3500000, growth: 8.1, managerId: "e2",
    managerName: "Sushil Thapa", city: "Bhaktapur", established: 2017,
  },
  {
    id: "b3", name: "Kathmandu Realty", type: "Real Estate", icon: "🏢",
    color: "#059669", revenue: 6100000, expenses: 1800000, profit: 4300000,
    staff: 18, target: 6000000, growth: 22.7, managerId: "e3",
    managerName: "Priya Maharjan", city: "Kathmandu", established: 2014,
  },
  {
    id: "b4", name: "Nepal Logistics", type: "Transport", icon: "🚛",
    color: "#D97706", revenue: 2750000, expenses: 2400000, profit: 350000,
    staff: 65, target: 3000000, growth: -3.2, managerId: "e4",
    managerName: "Ramesh Tamang", city: "Lalitpur", established: 2018,
  },
  {
    id: "b5", name: "Summit Retail", type: "Retail", icon: "🛍️",
    color: "#DB2777", revenue: 1900000, expenses: 1400000, profit: 500000,
    staff: 31, target: 2000000, growth: 5.6, managerId: "e5",
    managerName: "Anjali Shrestha", city: "Pokhara", established: 2019,
  },
  {
    id: "b6", name: "Peak Manufacturing", type: "Manufacturing", icon: "⚙️",
    color: "#0891B2", revenue: 5500000, expenses: 3800000, profit: 1700000,
    staff: 92, target: 4700000, growth: 18.1, managerId: "e6",
    managerName: "Dipesh Gurung", city: "Birgunj", established: 2013,
  },
];

export const EMPLOYEES: Employee[] = [
  { id: "e1", name: "Binod Karmacharya", phone: "+977 9801234501", role: "Business Manager", businessId: "b1", businessName: "Everest Construction", avatar: "BK", performanceScore: 91, attendanceRate: 96, salary: 85000, department: "Management", joinDate: "2016-03-01", status: "active" },
  { id: "e2", name: "Sushil Thapa", phone: "+977 9801234502", role: "Business Manager", businessId: "b2", businessName: "Himalayan Trading", avatar: "ST", performanceScore: 78, attendanceRate: 88, salary: 75000, department: "Management", joinDate: "2018-06-15", status: "active" },
  { id: "e3", name: "Priya Maharjan", phone: "+977 9801234503", role: "Business Manager", businessId: "b3", businessName: "Kathmandu Realty", avatar: "PM", performanceScore: 95, attendanceRate: 98, salary: 110000, department: "Management", joinDate: "2015-01-10", status: "active" },
  { id: "e4", name: "Ramesh Tamang", phone: "+977 9801234504", role: "Business Manager", businessId: "b4", businessName: "Nepal Logistics", avatar: "RT", performanceScore: 64, attendanceRate: 82, salary: 70000, department: "Management", joinDate: "2019-02-20", status: "active" },
  { id: "e5", name: "Anjali Shrestha", phone: "+977 9801234505", role: "Business Manager", businessId: "b5", businessName: "Summit Retail", avatar: "AS", performanceScore: 82, attendanceRate: 94, salary: 68000, department: "Management", joinDate: "2020-04-05", status: "active" },
  { id: "e6", name: "Dipesh Gurung", phone: "+977 9801234506", role: "Business Manager", businessId: "b6", businessName: "Peak Manufacturing", avatar: "DG", performanceScore: 88, attendanceRate: 93, salary: 95000, department: "Management", joinDate: "2014-09-12", status: "active" },
  { id: "e7", name: "Hari Bhandari", phone: "+977 9801234507", role: "Sales Executive", businessId: "b1", businessName: "Everest Construction", avatar: "HB", performanceScore: 86, attendanceRate: 91, salary: 45000, department: "Sales", joinDate: "2019-07-22", status: "active" },
  { id: "e8", name: "Sunita Poudel", phone: "+977 9801234508", role: "Sales Executive", businessId: "b2", businessName: "Himalayan Trading", avatar: "SP", performanceScore: 74, attendanceRate: 86, salary: 38000, department: "Sales", joinDate: "2020-03-18", status: "active" },
  { id: "e9", name: "Nabin Rai", phone: "+977 9801234509", role: "Warehouse Lead", businessId: "b2", businessName: "Himalayan Trading", avatar: "NR", performanceScore: 80, attendanceRate: 92, salary: 42000, department: "Operations", joinDate: "2019-11-05", status: "active" },
  { id: "e10", name: "Kamala Devi", phone: "+977 9801234510", role: "Property Agent", businessId: "b3", businessName: "Kathmandu Realty", avatar: "KD", performanceScore: 92, attendanceRate: 97, salary: 65000, department: "Sales", joinDate: "2017-08-14", status: "active" },
  { id: "e11", name: "Mohan Lal", phone: "+977 9801234511", role: "Fleet Supervisor", businessId: "b4", businessName: "Nepal Logistics", avatar: "ML", performanceScore: 61, attendanceRate: 80, salary: 35000, department: "Operations", joinDate: "2020-01-09", status: "active" },
  { id: "e12", name: "Ritu Khanal", phone: "+977 9801234512", role: "Store Manager", businessId: "b5", businessName: "Summit Retail", avatar: "RK", performanceScore: 85, attendanceRate: 95, salary: 52000, department: "Operations", joinDate: "2021-05-20", status: "active" },
  { id: "e13", name: "Bikash Adhikari", phone: "+977 9801234513", role: "Production Lead", businessId: "b6", businessName: "Peak Manufacturing", avatar: "BA", performanceScore: 89, attendanceRate: 94, salary: 58000, department: "Production", joinDate: "2016-02-28", status: "active" },
  { id: "e14", name: "Laxmi Karki", phone: "+977 9801234514", role: "Accountant", businessId: "b1", businessName: "Everest Construction", avatar: "LK", performanceScore: 90, attendanceRate: 99, salary: 55000, department: "Finance", joinDate: "2018-09-01", status: "active" },
  { id: "e15", name: "Arjun Basnet", phone: "+977 9801234515", role: "Site Engineer", businessId: "b1", businessName: "Everest Construction", avatar: "AB", performanceScore: 77, attendanceRate: 89, salary: 62000, department: "Engineering", joinDate: "2020-08-11", status: "leave" },
  { id: "e16", name: "Sita Rana", phone: "+977 9801234516", role: "Logistics Coordinator", businessId: "b4", businessName: "Nepal Logistics", avatar: "SR", performanceScore: 68, attendanceRate: 85, salary: 40000, department: "Operations", joinDate: "2021-03-14", status: "active" },
  { id: "e17", name: "Manish KC", phone: "+977 9801234517", role: "QA Inspector", businessId: "b6", businessName: "Peak Manufacturing", avatar: "MK", performanceScore: 83, attendanceRate: 91, salary: 48000, department: "Quality", joinDate: "2019-06-25", status: "active" },
  { id: "e18", name: "Pooja Ghimire", phone: "+977 9801234518", role: "Marketing Lead", businessId: "b5", businessName: "Summit Retail", avatar: "PG", performanceScore: 79, attendanceRate: 90, salary: 50000, department: "Marketing", joinDate: "2022-01-10", status: "active" },
];

export const TASKS: Task[] = [
  { id: "t1", title: "Q2 Financial Audit Submission", description: "Compile all receipts, payables, and quarterly financials for auditor review.", status: "inprogress", priority: "high", assigneeId: "e14", assigneeName: "Laxmi Karki", businessId: "b1", businessName: "Everest Construction", dueDate: "2025-06-30", createdAt: "2025-06-10" },
  { id: "t2", title: "Site Safety Inspection — Baluwatar Project", description: "Conduct full HSE walkthrough before concrete pour begins.", status: "todo", priority: "high", assigneeId: "e15", assigneeName: "Arjun Basnet", businessId: "b1", businessName: "Everest Construction", dueDate: "2025-07-02", createdAt: "2025-06-12" },
  { id: "t3", title: "Import Clearance — July Stock Batch", description: "Coordinate customs broker for incoming goods from Kolkata port.", status: "review", priority: "medium", assigneeId: "e9", assigneeName: "Nabin Rai", businessId: "b2", businessName: "Himalayan Trading", dueDate: "2025-07-05", createdAt: "2025-06-08" },
  { id: "t4", title: "New Property Listing — Baneshwor 4BHK", description: "Photograph, valuate, and publish new listing on portal.", status: "done", priority: "low", assigneeId: "e10", assigneeName: "Kamala Devi", businessId: "b3", businessName: "Kathmandu Realty", dueDate: "2025-06-20", createdAt: "2025-06-01" },
  { id: "t5", title: "Fleet Maintenance Schedule", description: "Service 12 trucks due for 10k km checkup before July monsoon routes.", status: "inprogress", priority: "high", assigneeId: "e11", assigneeName: "Mohan Lal", businessId: "b4", businessName: "Nepal Logistics", dueDate: "2025-07-08", createdAt: "2025-06-09" },
  { id: "t6", title: "Mid-Year Staff Review Compilation", description: "Gather performance data from all managers for mid-year appraisals.", status: "todo", priority: "medium", assigneeId: "e2", assigneeName: "Sushil Thapa", businessId: "b2", businessName: "Himalayan Trading", dueDate: "2025-07-15", createdAt: "2025-06-14" },
  { id: "t7", title: "Monsoon Season Inventory Prep", description: "Stock up on fast-moving seasonal items before end of month.", status: "review", priority: "medium", assigneeId: "e12", assigneeName: "Ritu Khanal", businessId: "b5", businessName: "Summit Retail", dueDate: "2025-06-28", createdAt: "2025-06-05" },
  { id: "t8", title: "ISO 9001 Documentation Update", description: "Update process manuals and quality records for annual certification renewal.", status: "inprogress", priority: "high", assigneeId: "e17", assigneeName: "Manish KC", businessId: "b6", businessName: "Peak Manufacturing", dueDate: "2025-07-20", createdAt: "2025-06-11" },
  { id: "t9", title: "July Sales Campaign Brief", description: "Draft promotional plan for Dashain pre-season push.", status: "todo", priority: "low", assigneeId: "e18", assigneeName: "Pooja Ghimire", businessId: "b5", businessName: "Summit Retail", dueDate: "2025-07-10", createdAt: "2025-06-13" },
  { id: "t10", title: "Bank Reconciliation — June", description: "Match bank statement transactions against internal records.", status: "done", priority: "medium", assigneeId: "e14", assigneeName: "Laxmi Karki", businessId: "b1", businessName: "Everest Construction", dueDate: "2025-06-15", createdAt: "2025-06-03" },
  { id: "t11", title: "New Warehouse Layout Planning", description: "Redesign racking layout for improved pick-pack efficiency.", status: "todo", priority: "medium", assigneeId: "e9", assigneeName: "Nabin Rai", businessId: "b2", businessName: "Himalayan Trading", dueDate: "2025-07-25", createdAt: "2025-06-15" },
  { id: "t12", title: "Client Handover — Sundarijal Villa", description: "Complete final walk-through and handover documents for property client.", status: "done", priority: "high", assigneeId: "e10", assigneeName: "Kamala Devi", businessId: "b3", businessName: "Kathmandu Realty", dueDate: "2025-06-18", createdAt: "2025-06-02" },
];

export const MONTHLY_DATA: Record<string, MonthlyData[]> = {
  b1: [
    { month: "Jan", revenue: 3800000, expenses: 2500000, profit: 1300000 },
    { month: "Feb", revenue: 4100000, expenses: 2700000, profit: 1400000 },
    { month: "Mar", revenue: 3600000, expenses: 2400000, profit: 1200000 },
    { month: "Apr", revenue: 4400000, expenses: 2900000, profit: 1500000 },
    { month: "May", revenue: 4700000, expenses: 3000000, profit: 1700000 },
    { month: "Jun", revenue: 4850000, expenses: 3120000, profit: 1730000 },
  ],
  b2: [
    { month: "Jan", revenue: 2800000, expenses: 1900000, profit: 900000 },
    { month: "Feb", revenue: 2950000, expenses: 1950000, profit: 1000000 },
    { month: "Mar", revenue: 2700000, expenses: 1850000, profit: 850000 },
    { month: "Apr", revenue: 3000000, expenses: 2000000, profit: 1000000 },
    { month: "May", revenue: 3100000, expenses: 2050000, profit: 1050000 },
    { month: "Jun", revenue: 3200000, expenses: 2100000, profit: 1100000 },
  ],
  b3: [
    { month: "Jan", revenue: 4500000, expenses: 1400000, profit: 3100000 },
    { month: "Feb", revenue: 4800000, expenses: 1500000, profit: 3300000 },
    { month: "Mar", revenue: 5000000, expenses: 1600000, profit: 3400000 },
    { month: "Apr", revenue: 5400000, expenses: 1700000, profit: 3700000 },
    { month: "May", revenue: 5800000, expenses: 1750000, profit: 4050000 },
    { month: "Jun", revenue: 6100000, expenses: 1800000, profit: 4300000 },
  ],
  b4: [
    { month: "Jan", revenue: 3000000, expenses: 2600000, profit: 400000 },
    { month: "Feb", revenue: 2900000, expenses: 2550000, profit: 350000 },
    { month: "Mar", revenue: 2800000, expenses: 2480000, profit: 320000 },
    { month: "Apr", revenue: 2850000, expenses: 2430000, profit: 420000 },
    { month: "May", revenue: 2700000, expenses: 2380000, profit: 320000 },
    { month: "Jun", revenue: 2750000, expenses: 2400000, profit: 350000 },
  ],
  b5: [
    { month: "Jan", revenue: 1600000, expenses: 1200000, profit: 400000 },
    { month: "Feb", revenue: 1700000, expenses: 1250000, profit: 450000 },
    { month: "Mar", revenue: 1650000, expenses: 1220000, profit: 430000 },
    { month: "Apr", revenue: 1750000, expenses: 1300000, profit: 450000 },
    { month: "May", revenue: 1850000, expenses: 1370000, profit: 480000 },
    { month: "Jun", revenue: 1900000, expenses: 1400000, profit: 500000 },
  ],
  b6: [
    { month: "Jan", revenue: 4200000, expenses: 3000000, profit: 1200000 },
    { month: "Feb", revenue: 4400000, expenses: 3100000, profit: 1300000 },
    { month: "Mar", revenue: 4600000, expenses: 3200000, profit: 1400000 },
    { month: "Apr", revenue: 4900000, expenses: 3400000, profit: 1500000 },
    { month: "May", revenue: 5200000, expenses: 3600000, profit: 1600000 },
    { month: "Jun", revenue: 5500000, expenses: 3800000, profit: 1700000 },
  ],
};

export const GROUP_MONTHLY: MonthlyData[] = [
  { month: "Jan", revenue: 19900000, expenses: 12600000, profit: 7300000 },
  { month: "Feb", revenue: 20850000, expenses: 13050000, profit: 7800000 },
  { month: "Mar", revenue: 20350000, expenses: 12750000, profit: 7600000 },
  { month: "Apr", revenue: 22300000, expenses: 13730000, profit: 8570000 },
  { month: "May", revenue: 23350000, expenses: 14150000, profit: 9200000 },
  { month: "Jun", revenue: 24300000, expenses: 14620000, profit: 9680000 },
];

export const SALES_ENTRIES: SalesEntry[] = [
  { id: "s1", businessId: "b1", product: "Concrete Mix Supply", quantity: 120, revenue: 480000, date: "2025-06-14", staffId: "e7", staffName: "Hari Bhandari", status: "approved" },
  { id: "s2", businessId: "b2", product: "Steel Rods (12mm)", quantity: 500, revenue: 250000, date: "2025-06-14", staffId: "e8", staffName: "Sunita Poudel", status: "pending" },
  { id: "s3", businessId: "b3", product: "Commercial Plot — Kupandole", quantity: 1, revenue: 1800000, date: "2025-06-13", staffId: "e10", staffName: "Kamala Devi", status: "approved" },
  { id: "s4", businessId: "b4", product: "Long-Haul Transport (Birgunj–KTM)", quantity: 8, revenue: 96000, date: "2025-06-13", staffId: "e16", staffName: "Sita Rana", status: "approved" },
  { id: "s5", businessId: "b5", product: "Summer Apparel Bundle", quantity: 200, revenue: 140000, date: "2025-06-14", staffId: "e12", staffName: "Ritu Khanal", status: "pending" },
  { id: "s6", businessId: "b6", product: "Steel Frame Assembly", quantity: 50, revenue: 350000, date: "2025-06-12", staffId: "e13", staffName: "Bikash Adhikari", status: "approved" },
];

export const ATTENDANCE: AttendanceRecord[] = [
  { id: "a1", employeeId: "e1", employeeName: "Binod Karmacharya", businessId: "b1", date: "2025-06-14", checkIn: "08:52", checkOut: "18:10", status: "present" },
  { id: "a2", employeeId: "e7", employeeName: "Hari Bhandari", businessId: "b1", date: "2025-06-14", checkIn: "09:05", checkOut: "17:45", status: "present" },
  { id: "a3", employeeId: "e15", employeeName: "Arjun Basnet", businessId: "b1", date: "2025-06-14", checkIn: "", checkOut: "", status: "absent" },
  { id: "a4", employeeId: "e2", employeeName: "Sushil Thapa", businessId: "b2", date: "2025-06-14", checkIn: "09:30", checkOut: "17:00", status: "late" },
  { id: "a5", employeeId: "e3", employeeName: "Priya Maharjan", businessId: "b3", date: "2025-06-14", checkIn: "08:45", checkOut: "19:00", status: "present" },
  { id: "a6", employeeId: "e4", employeeName: "Ramesh Tamang", businessId: "b4", date: "2025-06-14", checkIn: "09:20", checkOut: "17:30", status: "late" },
  { id: "a7", employeeId: "e11", employeeName: "Mohan Lal", businessId: "b4", date: "2025-06-14", checkIn: "", checkOut: "", status: "absent" },
  { id: "a8", employeeId: "e5", employeeName: "Anjali Shrestha", businessId: "b5", date: "2025-06-14", checkIn: "09:00", checkOut: "18:00", status: "present" },
  { id: "a9", employeeId: "e6", employeeName: "Dipesh Gurung", businessId: "b6", date: "2025-06-14", checkIn: "08:30", checkOut: "18:30", status: "present" },
];

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "warning", title: "Attendance Alert", message: "Nepal Logistics showing 18% drop in attendance this week", time: "2 min ago", read: false, businessId: "b4" },
  { id: "n2", type: "success", title: "Target Achieved", message: "Kathmandu Realty exceeded monthly target by 1.7%", time: "18 min ago", read: false, businessId: "b3" },
  { id: "n3", type: "info", title: "Manager Approval Pending", message: "3 sales entries awaiting approval in Himalayan Trading", time: "45 min ago", read: false, businessId: "b2" },
  { id: "n4", type: "success", title: "Record Month", message: "Peak Manufacturing posted best profit since inception", time: "1 hr ago", read: true, businessId: "b6" },
  { id: "n5", type: "danger", title: "Expense Spike", message: "Nepal Logistics fuel expenses up 22% vs last month", time: "3 hrs ago", read: true, businessId: "b4" },
  { id: "n6", type: "info", title: "New Task Created", message: "ISO 9001 documentation update assigned to Manish KC", time: "5 hrs ago", read: true, businessId: "b6" },
  { id: "n7", type: "warning", title: "Low Inventory", message: "Summit Retail: 3 product lines below reorder level", time: "1 day ago", read: true, businessId: "b5" },
];

export const WHATSAPP_MESSAGES: WhatsAppMessage[] = [
  { id: "w1", type: "daily_summary", recipient: "Adarsha Shrestha", recipientRole: "Group Manager", message: "📊 *Daily Group Summary — June 14*\n\nTotal Revenue Today: NPR 28.4L\nAttendance Rate: 87%\nPending Approvals: 3\n\nTop performer today: Kathmandu Realty (NPR 9.2L)\n⚠️ Alert: 2 absentees in Nepal Logistics", status: "read", time: "07:00 AM" },
  { id: "w2", type: "reminder", recipient: "Ramesh Tamang", recipientRole: "Business Manager", message: "🔔 *Reminder: Daily Sales Entry Pending*\n\nHi Ramesh, the sales entry for Nepal Logistics has not been submitted for today.\n\nPlease submit before 6 PM to avoid a missed-entry flag.\n\nBusinessSphere | Automated Alert", status: "delivered", time: "02:30 PM", businessId: "b4" },
  { id: "w3", type: "achievement", recipient: "Priya Maharjan", recipientRole: "Business Manager", message: "🎉 *Target Achieved!*\n\nCongratulations Priya! Kathmandu Realty has crossed the monthly revenue target of NPR 60L.\n\nCurrent: NPR 61L | Achievement: 101.7%\n\nKeep up the excellent work!", status: "read", time: "11:45 AM", businessId: "b3" },
  { id: "w4", type: "alert", recipient: "Adarsha Shrestha", recipientRole: "Group Manager", message: "⚠️ *Risk Alert: Nepal Logistics*\n\nFuel expense has risen 22% MoM (NPR 4.8L → 5.9L). Profit margin is at 12.7% — lowest in 6 months.\n\nRecommended: Review route efficiency and vendor contracts.", status: "read", time: "10:00 AM", businessId: "b4" },
  { id: "w5", type: "weekly_report", recipient: "Rabindra Shrestha", recipientRole: "Owner", message: "📋 *Weekly Owner Report — Week 24*\n\nGroup Revenue: NPR 2.43 Cr\nGroup Profit: NPR 92.4L\nBest Business: Kathmandu Realty (+22.7%)\nNeeds Attention: Nepal Logistics (-3.2%)\n\nFull report available on BusinessSphere dashboard.", status: "read", time: "Mon, 8:00 AM" },
  { id: "w6", type: "reminder", recipient: "Sushil Thapa", recipientRole: "Business Manager", message: "🔔 *Reminder: Staff Attendance Not Submitted*\n\nHimalayan Trading attendance sheet for June 13 is missing.\n\nPlease upload via the Data Entry portal or reply with confirmation.", status: "delivered", time: "Yesterday, 9:00 AM", businessId: "b2" },
];

export const AI_INSIGHTS: AIInsight[] = [
  { id: "ai1", type: "summary", title: "Group Performance — June 2025", description: "Total group revenue reached NPR 2.43 Cr this month, up 12.4% over May. Kathmandu Realty and Peak Manufacturing are driving growth. Nepal Logistics continues to face margin compression due to rising fuel and maintenance costs.", businessId: undefined, businessName: "All Businesses", impact: "high", createdAt: "2025-06-14" },
  { id: "ai2", type: "opportunity", title: "Kathmandu Realty: Premium Listing Demand Rising", description: "Realty search volume in Baneshwor and Lazimpat is up 31% this quarter. Expanding agent headcount by 2-3 in these areas could capture an estimated NPR 80-120L in additional annual commission.", businessId: "b3", businessName: "Kathmandu Realty", impact: "high", createdAt: "2025-06-14" },
  { id: "ai3", type: "risk", title: "Nepal Logistics: Margin Below Safe Threshold", description: "Profit margin has dropped to 12.7% — down from 18.3% six months ago. Fuel costs are the primary driver (+22% MoM). If the trend continues, breakeven risk in Q4 is significant without route or pricing adjustments.", businessId: "b4", businessName: "Nepal Logistics", impact: "high", createdAt: "2025-06-14" },
  { id: "ai4", type: "prediction", title: "Peak Manufacturing July Forecast", description: "Based on the last 6-month trend (+18.1% growth), Peak Manufacturing is projected to generate NPR 6.1-6.4 Cr in July. Production output needs to increase by ~12% to meet this ceiling without backlogs.", businessId: "b6", businessName: "Peak Manufacturing", impact: "medium", createdAt: "2025-06-13" },
  { id: "ai5", type: "opportunity", title: "Summit Retail: Monsoon Season Upsell Window", description: "Seasonal data shows Summit Retail typically sees a 35-40% spike in rain gear and household items in July-August. A targeted WhatsApp campaign to returning customers could yield NPR 8-15L additional revenue.", businessId: "b5", businessName: "Summit Retail", impact: "medium", createdAt: "2025-06-13" },
  { id: "ai6", type: "risk", title: "Himalayan Trading: Attendance Degrading", description: "Average attendance at Himalayan Trading has slipped from 92% to 85% over 8 weeks. This correlates with the recent turnover of two senior warehouse staff. HR intervention recommended within 2 weeks.", businessId: "b2", businessName: "Himalayan Trading", impact: "medium", createdAt: "2025-06-12" },
  { id: "ai7", type: "prediction", title: "Group H2 Revenue Projection", description: "If current growth rates hold, the group is on track for NPR 14.2-15.8 Cr in H2 2025. Key upside driver: Kathmandu Realty. Key downside risk: Nepal Logistics margin erosion.", businessId: undefined, businessName: "All Businesses", impact: "high", createdAt: "2025-06-12" },
];

export const AI_CHAT_RESPONSES: Record<string, string> = {
  "best performing": "**Kathmandu Realty** is the top performer this month. Revenue stands at NPR 61L — exceeding the NPR 60L target by 1.7%. Profit margin is 70.5%, the highest in the group by a wide margin. Manager Priya Maharjan's team closed two major property deals in Baneshwor this week.",
  "worst performing": "**Nepal Logistics** is currently the weakest performer. While revenue (NPR 27.5L) is decent, the profit margin has compressed to just 12.7%. Fuel cost increases of 22% MoM are the main culprit. I'd recommend an urgent review of route efficiency and renegotiating vendor contracts before Q3.",
  "top employee": "**Priya Maharjan** (Kathmandu Realty) scores highest overall with a 95% performance score and 98% attendance rate. Close behind her is **Kamala Devi** (92%) and **Binod Karmacharya** (91%). Priya's team has outperformed targets for 4 consecutive months.",
  "profit": "Group profit this month is **NPR 96.8L**, up from NPR 92L in May — a 5.2% improvement. Kathmandu Realty contributes the lion's share (NPR 43L), followed by Everest Construction (NPR 17.3L) and Peak Manufacturing (NPR 17L). Nepal Logistics is the drag at only NPR 3.5L.",
  "growth": "Peak Manufacturing shows the strongest MoM growth at **+18.1%**, driven by new production contracts. Kathmandu Realty is second at **+22.7% YTD** annualized. Nepal Logistics is the only business in negative territory at -3.2%, which warrants immediate attention.",
  "attendance": "Group-wide attendance this week is **87%**. Everest Construction leads at 96%, Kathmandu Realty close behind at 98%. Nepal Logistics has the lowest at 82%, with 2 absentees today including Fleet Supervisor Mohan Lal. Himalayan Trading has been trending down — from 92% to 85% over 8 weeks.",
  "revenue": "Total group revenue this month is **NPR 2.43 Cr**. Kathmandu Realty (NPR 61L) and Everest Construction (NPR 48.5L) together account for 45% of it. The group has grown revenue 12.4% since January, with a June-over-May increase of 4.1%.",
  "default": "I can help you analyze any business or metric across the group. Try asking about revenue, profits, attendance, best/worst performance, specific business names, or employee performance. I have full visibility into all 6 businesses managed by Adarsha Shrestha under Mr. Rabindra Shrestha's group.",
};

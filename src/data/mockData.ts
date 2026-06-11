import type {
  Business, Task, MonthlyData, Notification, WhatsAppMessage,
  AIInsight, LabClient, Salesperson, AgingRow, InventoryItem,
  FactoryOrder, Property, Tenant, MaintenanceRequest, RentCollection,
  HotelMetrics, HotelDepartment, SalesRecord, CollectionRecord,
  LabInvoice, VisitReport, ClientActivity, SalesDailyTask, TaskMessage,
} from "../types";

export const BUSINESSES: Business[] = [
  {
    id: "b1", name: "Shrestha Diagnostics Lab", type: "laboratory", icon: "🔬",
    color: "#2563EB", revenue: 4850000, expenses: 3120000, profit: 1730000, ebitda: 1730000,
    staff: 48, revenueTarget: 5000000, collectionTarget: 4200000, collectionAchieved: 3680000,
    growth: 12.4, managerId: "m1", managerName: "Dr. Sarah Chen", city: "Kathmandu", established: 2015,
    outstandingReceivables: 1850000, cashPosition: 2400000, openTasks: 14, criticalAlerts: 3,
    ytdRevenue: 25400000, ytdProfit: 9100000,
  },
  {
    id: "b2", name: "Shrestha Steelworks", type: "factory", icon: "🏭",
    color: "#7C3AED", revenue: 8500000, expenses: 5100000, profit: 3400000, ebitda: 3400000,
    staff: 120, revenueTarget: 9000000, collectionTarget: 7500000, collectionAchieved: 6800000,
    growth: 8.1, managerId: "m2", managerName: "Rajesh Thapa", city: "Birgunj", established: 2010,
    outstandingReceivables: 2200000, cashPosition: 5100000, openTasks: 8, criticalAlerts: 1,
    ytdRevenue: 48200000, ytdProfit: 19200000,
  },
  {
    id: "b3", name: "Shrestha Real Estate", type: "apartment", icon: "🏠",
    color: "#059669", revenue: 2100000, expenses: 800000, profit: 1300000, ebitda: 1300000,
    staff: 15, revenueTarget: 2000000, collectionTarget: 1950000, collectionAchieved: 1890000,
    growth: 22.7, managerId: "m3", managerName: "Anita Sharma", city: "Lalitpur", established: 2018,
    outstandingReceivables: 120000, cashPosition: 890000, openTasks: 5, criticalAlerts: 0,
    ytdRevenue: 11950000, ytdProfit: 7380000,
  },
  {
    id: "b4", name: "Grand Executive Hotel", type: "hotel", icon: "🏨",
    color: "#D97706", revenue: 5500000, expenses: 3400000, profit: 2100000, ebitda: 2100000,
    staff: 85, revenueTarget: 6000000, collectionTarget: 5500000, collectionAchieved: 5200000,
    growth: -3.2, managerId: "m4", managerName: "Michael Wong", city: "Kathmandu", established: 2019,
    outstandingReceivables: 450000, cashPosition: 3200000, openTasks: 0, criticalAlerts: 2,
    ytdRevenue: 33400000, ytdProfit: 12700000,
  },
];

export const LAB_CLIENTS: LabClient[] = [
  { id: "c1", name: "City Hospital", type: "hospital", contactPerson: "Dr. Ram Poudel", phone: "+977 9801111001", assignedSalesperson: "Hari Bhandari", assignedSalespersonId: "sp1", totalRevenue: 2800000, totalCollected: 1980000, outstanding: 820000, riskLevel: "critical", lastPaymentDate: "2025-03-15", joinDate: "2018-04-10", status: "active", city: "Kathmandu", current: 0, days1_30: 120000, days31_60: 180000, days61_90: 200000, days90plus: 320000, lastVisitDate: "2025-06-05", nextFollowupDate: "2025-06-12", lastFollowupDate: "2025-06-08", daysOverdue: 87 },
  { id: "c2", name: "Valley Diagnostic Center", type: "diagnostic", contactPerson: "Dr. Sunita Rai", phone: "+977 9801111002", assignedSalesperson: "Hari Bhandari", assignedSalespersonId: "sp1", totalRevenue: 1950000, totalCollected: 1750000, outstanding: 200000, riskLevel: "medium", lastPaymentDate: "2025-05-28", joinDate: "2019-08-22", status: "active", city: "Lalitpur", current: 80000, days1_30: 120000, days31_60: 0, days61_90: 0, days90plus: 0, lastVisitDate: "2025-06-09", nextFollowupDate: "2025-06-14", lastFollowupDate: "2025-06-09", daysOverdue: 13 },
  { id: "c3", name: "Greenlife Clinic", type: "clinic", contactPerson: "Dr. Anil Karki", phone: "+977 9801111003", assignedSalesperson: "Sita Gurung", assignedSalespersonId: "sp2", totalRevenue: 980000, totalCollected: 920000, outstanding: 60000, riskLevel: "low", lastPaymentDate: "2025-06-08", joinDate: "2020-11-05", status: "active", city: "Bhaktapur", current: 60000, days1_30: 0, days31_60: 0, days61_90: 0, days90plus: 0, lastVisitDate: "2025-06-07", nextFollowupDate: "2025-06-20", lastFollowupDate: "2025-06-07", daysOverdue: 2 },
  { id: "c4", name: "Nepal Corporate Health", type: "corporate", contactPerson: "Ms. Priya Shrestha", phone: "+977 9801111004", assignedSalesperson: "Sita Gurung", assignedSalespersonId: "sp2", totalRevenue: 1450000, totalCollected: 1100000, outstanding: 350000, riskLevel: "high", lastPaymentDate: "2025-04-20", joinDate: "2021-02-14", status: "active", city: "Kathmandu", current: 50000, days1_30: 80000, days31_60: 120000, days61_90: 100000, days90plus: 0, lastVisitDate: "2025-05-28", nextFollowupDate: "2025-06-11", lastFollowupDate: "2025-06-03", daysOverdue: 51 },
  { id: "c5", name: "Dr. Bikash Memorial", type: "doctor", contactPerson: "Dr. Bikash Thapa", phone: "+977 9801111005", assignedSalesperson: "Ramesh KC", assignedSalespersonId: "sp3", totalRevenue: 620000, totalCollected: 580000, outstanding: 40000, riskLevel: "low", lastPaymentDate: "2025-06-01", joinDate: "2022-06-18", status: "active", city: "Pokhara", current: 40000, days1_30: 0, days31_60: 0, days61_90: 0, days90plus: 0, lastVisitDate: "2025-06-02", nextFollowupDate: "2025-06-18", lastFollowupDate: "2025-06-02", daysOverdue: 9 },
  { id: "c6", name: "Mega Builders Health Camp", type: "corporate", contactPerson: "Mr. Suresh Lama", phone: "+977 9801111006", assignedSalesperson: "Ramesh KC", assignedSalespersonId: "sp3", totalRevenue: 890000, totalCollected: 490000, outstanding: 400000, riskLevel: "critical", lastPaymentDate: "2025-01-10", joinDate: "2023-01-20", status: "active", city: "Kathmandu", current: 0, days1_30: 0, days31_60: 80000, days61_90: 120000, days90plus: 200000, lastVisitDate: "2025-05-15", nextFollowupDate: "2025-06-10", lastFollowupDate: "2025-06-01", daysOverdue: 151 },
  { id: "c7", name: "Sunrise Clinic", type: "clinic", contactPerson: "Dr. Meena Shrestha", phone: "+977 9801111007", assignedSalesperson: "Hari Bhandari", assignedSalespersonId: "sp1", totalRevenue: 420000, totalCollected: 375000, outstanding: 45000, riskLevel: "low", lastPaymentDate: "2025-06-05", joinDate: "2023-06-01", status: "active", city: "Kathmandu", current: 45000, days1_30: 0, days31_60: 0, days61_90: 0, days90plus: 0, lastVisitDate: "2025-05-20", nextFollowupDate: "2025-06-10", lastFollowupDate: "2025-05-20", daysOverdue: 5 },
];

export const SALESPEOPLE: Salesperson[] = [
  { id: "sp1", name: "Hari Bhandari", phone: "+977 9802222001", territory: "Kathmandu Central", businessId: "b1", avatar: "HB", joinDate: "2019-03-01", status: "active", monthlySalesTarget: 1200000, monthlyCollectionTarget: 1000000, monthlyRevenue: 1150000, monthlyCollection: 820000, clientCount: 18, newClientsThisMonth: 2, outstandingBalance: 1020000, salesAchievementPct: 96, collectionAchievementPct: 82, riskScore: 72, todayVisits: 3, todayCollections: 1, rank: 2, forecastAchievement: 94 },
  { id: "sp2", name: "Sita Gurung", phone: "+977 9802222002", territory: "Lalitpur & Bhaktapur", businessId: "b1", avatar: "SG", joinDate: "2020-07-15", status: "active", monthlySalesTarget: 900000, monthlyCollectionTarget: 800000, monthlyRevenue: 980000, monthlyCollection: 760000, clientCount: 14, newClientsThisMonth: 3, outstandingBalance: 410000, salesAchievementPct: 109, collectionAchievementPct: 95, riskScore: 28, todayVisits: 2, todayCollections: 2, rank: 1, forecastAchievement: 108 },
  { id: "sp3", name: "Ramesh KC", phone: "+977 9802222003", territory: "Outside Valley", businessId: "b1", avatar: "RK", joinDate: "2021-01-10", status: "active", monthlySalesTarget: 700000, monthlyCollectionTarget: 600000, monthlyRevenue: 620000, monthlyCollection: 480000, clientCount: 11, newClientsThisMonth: 1, outstandingBalance: 440000, salesAchievementPct: 89, collectionAchievementPct: 80, riskScore: 65, todayVisits: 1, todayCollections: 0, rank: 4, forecastAchievement: 85 },
  { id: "sp4", name: "Anita Tamang", phone: "+977 9802222004", territory: "Kathmandu North", businessId: "b1", avatar: "AT", joinDate: "2022-04-20", status: "active", monthlySalesTarget: 800000, monthlyCollectionTarget: 700000, monthlyRevenue: 850000, monthlyCollection: 720000, clientCount: 12, newClientsThisMonth: 2, outstandingBalance: 280000, salesAchievementPct: 106, collectionAchievementPct: 103, riskScore: 18, todayVisits: 2, todayCollections: 1, rank: 3, forecastAchievement: 105 },
  { id: "sp5", name: "Bikash Sharma", phone: "+977 9802222005", territory: "Kathmandu South", businessId: "b1", avatar: "BS", joinDate: "2023-02-01", status: "active", monthlySalesTarget: 600000, monthlyCollectionTarget: 500000, monthlyRevenue: 520000, monthlyCollection: 400000, clientCount: 9, newClientsThisMonth: 0, outstandingBalance: 320000, salesAchievementPct: 87, collectionAchievementPct: 80, riskScore: 58, todayVisits: 1, todayCollections: 0, rank: 5, forecastAchievement: 82 },
];

export const LAB_INVOICES: LabInvoice[] = [
  { id: "inv1", clientId: "c1", clientName: "City Hospital", invoiceNumber: "LAB-2025-1842", date: "2025-05-15", amount: 185000, paid: 0, outstanding: 185000, status: "overdue", expectedPaymentDate: "2025-05-30", serviceType: "Pathology Panel", salespersonId: "sp1" },
  { id: "inv2", clientId: "c1", clientName: "City Hospital", invoiceNumber: "LAB-2025-1798", date: "2025-04-10", amount: 320000, paid: 0, outstanding: 320000, status: "overdue", expectedPaymentDate: "2025-04-25", serviceType: "Microbiology", salespersonId: "sp1" },
  { id: "inv3", clientId: "c2", clientName: "Valley Diagnostic Center", invoiceNumber: "LAB-2025-1901", date: "2025-06-09", amount: 92000, paid: 92000, outstanding: 0, status: "paid", expectedPaymentDate: "2025-06-20", serviceType: "Hematology", salespersonId: "sp1" },
  { id: "inv4", clientId: "c2", clientName: "Valley Diagnostic Center", invoiceNumber: "LAB-2025-1855", date: "2025-05-20", amount: 120000, paid: 0, outstanding: 120000, status: "pending", expectedPaymentDate: "2025-06-15", serviceType: "Biochemistry", salespersonId: "sp1" },
  { id: "inv5", clientId: "c7", clientName: "Sunrise Clinic", invoiceNumber: "LAB-2025-1890", date: "2025-06-08", amount: 45000, paid: 0, outstanding: 45000, status: "pending", expectedPaymentDate: "2025-06-18", serviceType: "Routine Tests", salespersonId: "sp1" },
  { id: "inv6", clientId: "c4", clientName: "Nepal Corporate Health", invoiceNumber: "LAB-2025-1820", date: "2025-05-01", amount: 128000, paid: 80000, outstanding: 48000, status: "partial", expectedPaymentDate: "2025-05-15", serviceType: "Corporate Health Camp", salespersonId: "sp2" },
];

export const VISIT_REPORTS: VisitReport[] = [
  { id: "vr1", clientId: "c1", clientName: "City Hospital", salespersonId: "sp1", visitDate: "2025-06-05", purpose: "Collection follow-up", notes: "Met Dr. Poudel. Promised payment by June 15 for NPR 1.5L. Needs escalation if not received.", nextFollowup: "2025-06-15", potentialRevenue: 200000, collectionPromise: 150000, outcome: "neutral" },
  { id: "vr2", clientId: "c2", clientName: "Valley Diagnostic Center", salespersonId: "sp1", visitDate: "2025-06-09", purpose: "Relationship visit", notes: "Discussed new test panel. Client interested in molecular diagnostics.", nextFollowup: "2025-06-20", potentialRevenue: 150000, collectionPromise: 120000, outcome: "positive" },
  { id: "vr3", clientId: "c7", clientName: "Sunrise Clinic", salespersonId: "sp1", visitDate: "2025-05-20", purpose: "Routine check-in", notes: "Clinic running well. Asked for credit extension.", nextFollowup: "2025-06-10", potentialRevenue: 50000, collectionPromise: 45000, outcome: "neutral" },
];

export const CLIENT_ACTIVITIES: ClientActivity[] = [
  { id: "ca1", clientId: "c1", type: "call", date: "2025-06-08", description: "Called accounts dept — no answer", salespersonId: "sp1" },
  { id: "ca2", clientId: "c1", type: "whatsapp", date: "2025-06-07", description: "Sent collection reminder via WhatsApp", salespersonId: "sp1" },
  { id: "ca3", clientId: "c1", type: "visit", date: "2025-06-05", description: "In-person visit — payment promise received", salespersonId: "sp1" },
  { id: "ca4", clientId: "c2", type: "meeting", date: "2025-06-09", description: "Quarterly review with Dr. Sunita Rai", salespersonId: "sp1" },
  { id: "ca5", clientId: "c7", type: "call", date: "2025-06-10", description: "Reminder call for Sunrise Clinic collection", salespersonId: "sp1" },
];

export const SALES_DAILY_TASKS: SalesDailyTask[] = [
  { id: "dt1", salespersonId: "sp1", type: "visit", title: "Visit City Hospital", clientId: "c1", clientName: "City Hospital", dueTime: "10:00 AM", completed: false, priority: "critical", autoGenerated: false },
  { id: "dt2", salespersonId: "sp1", type: "collection", title: "Collect NPR 45,000", clientId: "c7", clientName: "Sunrise Clinic", amount: 45000, dueTime: "11:30 AM", completed: false, priority: "high", autoGenerated: true },
  { id: "dt3", salespersonId: "sp1", type: "call", title: "Call Valley Diagnostic", clientId: "c2", clientName: "Valley Diagnostic Center", dueTime: "2:00 PM", completed: false, priority: "medium", autoGenerated: false },
  { id: "dt4", salespersonId: "sp1", type: "invoice", title: "Submit invoice — City Hospital", clientId: "c1", clientName: "City Hospital", amount: 185000, dueTime: "3:00 PM", completed: false, priority: "high", autoGenerated: false },
  { id: "dt5", salespersonId: "sp1", type: "followup", title: "Follow up overdue payment", clientId: "c1", clientName: "City Hospital", amount: 320000, dueTime: "4:30 PM", completed: false, priority: "critical", autoGenerated: true },
  { id: "dt6", salespersonId: "sp1", type: "visit", title: "Visit Sunrise Clinic", clientId: "c7", clientName: "Sunrise Clinic", dueTime: "5:00 PM", completed: true, priority: "medium", autoGenerated: false },
];

export const SP_AI_RESPONSES: Record<string, string> = {
  "visit today": "Priority visits for today:\n1. **City Hospital** — NPR 8.2L outstanding, 87 days overdue (10:00 AM)\n2. **Sunrise Clinic** — Collect NPR 45K (11:30 AM)\n3. **Valley Diagnostic** — Follow up on NPR 1.2L pending invoice",
  "highest outstanding": "Your top outstanding clients:\n1. City Hospital — NPR 8.2L\n2. Valley Diagnostic — NPR 2.0L\n3. Sunrise Clinic — NPR 45K",
  "due this week": "Collections due this week:\n- Sunrise Clinic: NPR 45K (today)\n- Valley Diagnostic: NPR 1.2L (by Jun 15)\n- City Hospital: NPR 1.5L promised (by Jun 15)",
  "hit target": "You need **NPR 1.8L more collection** to hit your monthly target of NPR 10L.\nCurrent: NPR 8.2L (82%)\nDays remaining: 20\nDaily pace needed: NPR 9,000/day",
  "not visited": "Clients not visited in 30+ days:\n- Sunrise Clinic (21 days ago)\n- City Hospital (5 days — OK)",
  "default": "Ask me:\n- Which clients should I visit today?\n- Which clients have highest outstanding?\n- What collections are due this week?\n- How much more to hit target?\n- Which clients haven't been visited recently?",
};

export const AGING_DATA: AgingRow[] = LAB_CLIENTS.map((c) => ({
  clientId: c.id, clientName: c.name, salesperson: c.assignedSalesperson,
  current: c.current, days1_30: c.days1_30, days31_60: c.days31_60,
  days61_90: c.days61_90, days90plus: c.days90plus,
  total: c.outstanding, riskLevel: c.riskLevel, lastPayment: c.lastPaymentDate,
}));

export const INVENTORY: InventoryItem[] = [
  { id: "inv1", name: "Steel Billets", category: "raw", openingStock: 450, purchased: 200, consumed: 380, sold: 0, closingStock: 270, unit: "MT", unitValue: 85000, totalValue: 22950000 },
  { id: "inv2", name: "TMT Rods (12mm)", category: "finished", openingStock: 120, purchased: 0, consumed: 0, sold: 95, closingStock: 85, unit: "MT", unitValue: 120000, totalValue: 10200000 },
  { id: "inv3", name: "Wire Rods", category: "finished", openingStock: 80, purchased: 0, consumed: 0, sold: 62, closingStock: 45, unit: "MT", unitValue: 95000, totalValue: 4275000 },
  { id: "inv4", name: "Semi-finished Coils", category: "wip", openingStock: 35, purchased: 0, consumed: 28, sold: 0, closingStock: 22, unit: "MT", unitValue: 78000, totalValue: 1716000 },
];

export const FACTORY_ORDERS: FactoryOrder[] = [
  { id: "fo1", client: "Mega Builders", product: "TMT Rods 12mm", quantity: 50, orderDate: "2025-06-01", expectedDelivery: "2025-06-20", status: "production", value: 6000000 },
  { id: "fo2", client: "Himalayan Infrastructure", product: "Wire Rods", quantity: 30, orderDate: "2025-06-05", expectedDelivery: "2025-06-25", status: "pending", value: 2850000 },
  { id: "fo3", client: "Valley Construction", product: "TMT Rods 16mm", quantity: 40, orderDate: "2025-05-20", expectedDelivery: "2025-06-15", status: "dispatch", value: 5200000 },
  { id: "fo4", client: "Eastern Developers", product: "Steel Billets", quantity: 25, orderDate: "2025-05-10", expectedDelivery: "2025-06-10", status: "delivered", value: 2125000 },
];

export const PROPERTIES: Property[] = [
  { id: "p1", unitNumber: "101", floor: 1, type: "2BHK", area: 950, monthlyRent: 35000, status: "occupied", tenantId: "t1", tenantName: "Rajesh Koirala" },
  { id: "p2", unitNumber: "102", floor: 1, type: "1BHK", area: 650, monthlyRent: 25000, status: "occupied", tenantId: "t2", tenantName: "Sunita Adhikari" },
  { id: "p3", unitNumber: "201", floor: 2, type: "3BHK", area: 1200, monthlyRent: 48000, status: "occupied", tenantId: "t3", tenantName: "Bikash Maharjan" },
  { id: "p4", unitNumber: "202", floor: 2, type: "2BHK", area: 950, monthlyRent: 35000, status: "vacant" },
  { id: "p5", unitNumber: "301", floor: 3, type: "penthouse", area: 1800, monthlyRent: 85000, status: "occupied", tenantId: "t4", tenantName: "Dr. Anjali Shrestha" },
  { id: "p6", unitNumber: "302", floor: 3, type: "2BHK", area: 950, monthlyRent: 38000, status: "maintenance" },
];

export const TENANTS: Tenant[] = [
  { id: "t1", name: "Rajesh Koirala", phone: "+977 9803333001", email: "rajesh@email.com", unitId: "p1", unitNumber: "101", moveInDate: "2023-04-01", contractExpiry: "2026-03-31", monthlyRent: 35000, securityDeposit: 70000, outstandingRent: 0, status: "active", paymentHistory: "excellent" },
  { id: "t2", name: "Sunita Adhikari", phone: "+977 9803333002", email: "sunita@email.com", unitId: "p2", unitNumber: "102", moveInDate: "2024-01-15", contractExpiry: "2025-12-31", monthlyRent: 25000, securityDeposit: 50000, outstandingRent: 0, status: "active", paymentHistory: "good" },
  { id: "t3", name: "Bikash Maharjan", phone: "+977 9803333003", email: "bikash@email.com", unitId: "p3", unitNumber: "201", moveInDate: "2022-08-01", contractExpiry: "2025-07-31", monthlyRent: 48000, securityDeposit: 96000, outstandingRent: 48000, status: "notice", paymentHistory: "poor" },
  { id: "t4", name: "Dr. Anjali Shrestha", phone: "+977 9803333004", email: "anjali@email.com", unitId: "p5", unitNumber: "301", moveInDate: "2021-06-01", contractExpiry: "2026-05-31", monthlyRent: 85000, securityDeposit: 170000, outstandingRent: 0, status: "active", paymentHistory: "excellent" },
];

export const MAINTENANCE: MaintenanceRequest[] = [
  { id: "mr1", unitNumber: "302", tenantName: "—", issue: "Water leakage in bathroom", priority: "high", status: "inprogress", reportedDate: "2025-06-08", cost: 15000 },
  { id: "mr2", unitNumber: "101", tenantName: "Rajesh Koirala", issue: "AC not cooling", priority: "medium", status: "open", reportedDate: "2025-06-10", cost: 0 },
  { id: "mr3", unitNumber: "201", tenantName: "Bikash Maharjan", issue: "Elevator access card issue", priority: "low", status: "resolved", reportedDate: "2025-06-01", resolvedDate: "2025-06-03", cost: 2000 },
];

export const RENT_COLLECTIONS: RentCollection[] = [
  { id: "rc1", tenantId: "t1", tenantName: "Rajesh Koirala", unitNumber: "101", month: "Jun 2025", amount: 35000, collected: 35000, outstanding: 0, paidDate: "2025-06-01", status: "paid" },
  { id: "rc2", tenantId: "t2", tenantName: "Sunita Adhikari", unitNumber: "102", month: "Jun 2025", amount: 25000, collected: 25000, outstanding: 0, paidDate: "2025-06-03", status: "paid" },
  { id: "rc3", tenantId: "t3", tenantName: "Bikash Maharjan", unitNumber: "201", month: "Jun 2025", amount: 48000, collected: 0, outstanding: 48000, status: "overdue" },
  { id: "rc4", tenantId: "t4", tenantName: "Dr. Anjali Shrestha", unitNumber: "301", month: "Jun 2025", amount: 85000, collected: 85000, outstanding: 0, paidDate: "2025-06-01", status: "paid" },
];

export const HOTEL_METRICS: HotelMetrics[] = [
  { month: "Jan", occupancyPct: 72, adr: 8500, revpar: 6120, goppar: 4200, revenue: 6200000, profit: 2500000, totalRooms: 120, availableRooms: 3720, soldRooms: 2678 },
  { month: "Feb", occupancyPct: 68, adr: 8200, revpar: 5576, goppar: 3800, revenue: 5800000, profit: 2300000, totalRooms: 120, availableRooms: 3360, soldRooms: 2285 },
  { month: "Mar", occupancyPct: 75, adr: 8800, revpar: 6600, goppar: 4500, revenue: 6500000, profit: 2700000, totalRooms: 120, availableRooms: 3720, soldRooms: 2790 },
  { month: "Apr", occupancyPct: 70, adr: 8600, revpar: 6020, goppar: 4100, revenue: 5900000, profit: 2300000, totalRooms: 120, availableRooms: 3600, soldRooms: 2520 },
  { month: "May", occupancyPct: 58, adr: 7900, revpar: 4582, goppar: 3100, revenue: 5600000, profit: 2100000, totalRooms: 120, availableRooms: 3720, soldRooms: 2158 },
  { month: "Jun", occupancyPct: 55, adr: 7800, revpar: 4290, goppar: 2900, revenue: 5500000, profit: 2100000, totalRooms: 120, availableRooms: 3600, soldRooms: 1980 },
];

export const HOTEL_DEPARTMENTS: HotelDepartment[] = [
  { id: "hd1", name: "Rooms Division", revenue: 3200000, expenses: 1800000, profit: 1400000, headcount: 35, target: 3500000, achievementPct: 91 },
  { id: "hd2", name: "Food & Beverage", revenue: 1500000, expenses: 980000, profit: 520000, headcount: 28, target: 1600000, achievementPct: 94 },
  { id: "hd3", name: "Banquet & Events", revenue: 580000, expenses: 320000, profit: 260000, headcount: 12, target: 700000, achievementPct: 83 },
  { id: "hd4", name: "Spa & Wellness", revenue: 220000, expenses: 140000, profit: 80000, headcount: 8, target: 250000, achievementPct: 88 },
];

export const TASKS: Task[] = [
  { id: "tk1", title: "Collect overdue — City Hospital", description: "NPR 8.2L pending 90+ days. Escalate to owner if no response by Friday.", type: "collection_followup", status: "inprogress", priority: "critical", assigneeId: "sp1", assigneeName: "Hari Bhandari", businessId: "b1", businessName: "Shrestha Diagnostics Lab", businessType: "laboratory", dueDate: "2025-06-12", createdAt: "2025-06-08", clientId: "c1", clientName: "City Hospital", amount: 820000 },
  { id: "tk2", title: "Client visit — Valley Diagnostic", description: "Quarterly review meeting and new test panel proposal.", type: "client_visit", status: "pending", priority: "medium", assigneeId: "sp1", assigneeName: "Hari Bhandari", businessId: "b1", businessName: "Shrestha Diagnostics Lab", businessType: "laboratory", dueDate: "2025-06-14", createdAt: "2025-06-10", clientId: "c2", clientName: "Valley Diagnostic Center" },
  { id: "tk3", title: "Invoice dispute — Mega Builders Health", description: "Client disputing NPR 1.2L on corporate health camp invoice.", type: "invoice_dispute", status: "escalated", priority: "high", assigneeId: "sp3", assigneeName: "Ramesh KC", businessId: "b1", businessName: "Shrestha Diagnostics Lab", businessType: "laboratory", dueDate: "2025-06-11", createdAt: "2025-06-05", clientId: "c6", clientName: "Mega Builders Health Camp", amount: 120000 },
  { id: "tk4", title: "Boiler inspection — Factory", description: "Schedule annual boiler and generator maintenance.", type: "maintenance", status: "pending", priority: "high", assigneeId: "m2", assigneeName: "Rajesh Thapa", businessId: "b2", businessName: "Shrestha Steelworks", businessType: "factory", dueDate: "2025-06-18", createdAt: "2025-06-09" },
  { id: "tk5", title: "Tenant renewal — Unit 201", description: "Bikash Maharjan contract expires July 2025. Outstanding rent must be cleared.", type: "tenant_renewal", status: "inprogress", priority: "medium", assigneeId: "m3", assigneeName: "Anita Sharma", businessId: "b3", businessName: "CityView Apartments", businessType: "apartment", dueDate: "2025-06-25", createdAt: "2025-06-07", clientId: "t3", clientName: "Bikash Maharjan" },
  { id: "tk6", title: "Collection follow-up — Mega Builders", description: "Factory client owing NPR 12L. Third missed commitment.", type: "escalation", status: "escalated", priority: "critical", assigneeId: "m2", assigneeName: "Rajesh Thapa", businessId: "b2", businessName: "Shrestha Steelworks", businessType: "factory", dueDate: "2025-06-10", createdAt: "2025-06-01", amount: 1200000 },
  { id: "tk7", title: "Q2 target review — Lab team", description: "Review salesperson targets and adjust for monsoon season.", type: "target_review", status: "pending", priority: "medium", assigneeId: "m1", assigneeName: "Dr. Sarah Chen", businessId: "b1", businessName: "Shrestha Diagnostics Lab", businessType: "laboratory", dueDate: "2025-06-20", createdAt: "2025-06-10" },
  { id: "tk8", title: "Water leakage repair — Unit 302", description: "Complete bathroom waterproofing before listing unit.", type: "maintenance", status: "inprogress", priority: "high", assigneeId: "m3", assigneeName: "Anita Sharma", businessId: "b3", businessName: "CityView Apartments", businessType: "apartment", dueDate: "2025-06-15", createdAt: "2025-06-08" },
];

export const MONTHLY_DATA: Record<string, MonthlyData[]> = {
  b1: [
    { month: "Jan", revenue: 3800000, expenses: 2500000, profit: 1300000, ebitda: 1300000, collections: 3200000, target: 4000000 },
    { month: "Feb", revenue: 4100000, expenses: 2700000, profit: 1400000, ebitda: 1400000, collections: 3500000, target: 4000000 },
    { month: "Mar", revenue: 3600000, expenses: 2400000, profit: 1200000, ebitda: 1200000, collections: 3100000, target: 4000000 },
    { month: "Apr", revenue: 4400000, expenses: 2900000, profit: 1500000, ebitda: 1500000, collections: 3800000, target: 4500000 },
    { month: "May", revenue: 4700000, expenses: 3000000, profit: 1700000, ebitda: 1700000, collections: 3900000, target: 4800000 },
    { month: "Jun", revenue: 4850000, expenses: 3120000, profit: 1730000, ebitda: 1730000, collections: 3680000, target: 5000000 },
  ],
  b2: [
    { month: "Jan", revenue: 7500000, expenses: 4500000, profit: 3000000, ebitda: 3000000, collections: 6200000, target: 8000000 },
    { month: "Feb", revenue: 7800000, expenses: 4600000, profit: 3200000, ebitda: 3200000, collections: 6500000, target: 8000000 },
    { month: "Mar", revenue: 7200000, expenses: 4400000, profit: 2800000, ebitda: 2800000, collections: 6000000, target: 8000000 },
    { month: "Apr", revenue: 8000000, expenses: 4800000, profit: 3200000, ebitda: 3200000, collections: 6800000, target: 8500000 },
    { month: "May", revenue: 8200000, expenses: 4900000, profit: 3300000, ebitda: 3300000, collections: 7000000, target: 8800000 },
    { month: "Jun", revenue: 8500000, expenses: 5100000, profit: 3400000, ebitda: 3400000, collections: 6800000, target: 9000000 },
  ],
  b3: [
    { month: "Jan", revenue: 1900000, expenses: 700000, profit: 1200000, ebitda: 1200000, collections: 1850000, target: 1900000 },
    { month: "Feb", revenue: 1950000, expenses: 720000, profit: 1230000, ebitda: 1230000, collections: 1900000, target: 1900000 },
    { month: "Mar", revenue: 1950000, expenses: 750000, profit: 1200000, ebitda: 1200000, collections: 1920000, target: 1950000 },
    { month: "Apr", revenue: 2000000, expenses: 750000, profit: 1250000, ebitda: 1250000, collections: 1980000, target: 2000000 },
    { month: "May", revenue: 2050000, expenses: 780000, profit: 1270000, ebitda: 1270000, collections: 2000000, target: 2000000 },
    { month: "Jun", revenue: 2100000, expenses: 800000, profit: 1300000, ebitda: 1300000, collections: 1890000, target: 2000000 },
  ],
  b4: [
    { month: "Jan", revenue: 6000000, expenses: 3600000, profit: 2400000, ebitda: 2400000, collections: 5800000, target: 6200000 },
    { month: "Feb", revenue: 5800000, expenses: 3500000, profit: 2300000, ebitda: 2300000, collections: 5600000, target: 6000000 },
    { month: "Mar", revenue: 6200000, expenses: 3700000, profit: 2500000, ebitda: 2500000, collections: 6000000, target: 6300000 },
    { month: "Apr", revenue: 5900000, expenses: 3600000, profit: 2300000, ebitda: 2300000, collections: 5700000, target: 6100000 },
    { month: "May", revenue: 5600000, expenses: 3500000, profit: 2100000, ebitda: 2100000, collections: 5400000, target: 6000000 },
    { month: "Jun", revenue: 5500000, expenses: 3400000, profit: 2100000, ebitda: 2100000, collections: 5200000, target: 6000000 },
  ],
};

export const GROUP_MONTHLY: MonthlyData[] = [
  { month: "Jan", revenue: 19200000, expenses: 11300000, profit: 7900000, ebitda: 7900000, collections: 17050000, target: 20100000 },
  { month: "Feb", revenue: 19650000, expenses: 11520000, profit: 8130000, ebitda: 8130000, collections: 17500000, target: 19900000 },
  { month: "Mar", revenue: 18950000, expenses: 11250000, profit: 7700000, ebitda: 7700000, collections: 17020000, target: 19850000 },
  { month: "Apr", revenue: 20300000, expenses: 12050000, profit: 8250000, ebitda: 8250000, collections: 18280000, target: 20600000 },
  { month: "May", revenue: 20550000, expenses: 12180000, profit: 8370000, ebitda: 8370000, collections: 18300000, target: 20880000 },
  { month: "Jun", revenue: 20950000, expenses: 12420000, profit: 8530000, ebitda: 8530000, collections: 17570000, target: 21000000 },
];

export const LAB_SALES: SalesRecord[] = [
  { id: "ls1", date: "2025-06-10", clientName: "City Hospital", amount: 185000, salespersonId: "sp1", salespersonName: "Hari Bhandari", businessId: "b1", status: "invoiced" },
  { id: "ls2", date: "2025-06-09", clientName: "Valley Diagnostic Center", amount: 92000, salespersonId: "sp1", salespersonName: "Hari Bhandari", businessId: "b1", status: "collected" },
  { id: "ls3", date: "2025-06-08", clientName: "Greenlife Clinic", amount: 45000, salespersonId: "sp2", salespersonName: "Sita Gurung", businessId: "b1", status: "collected" },
  { id: "ls4", date: "2025-06-07", clientName: "Nepal Corporate Health", amount: 128000, salespersonId: "sp2", salespersonName: "Sita Gurung", businessId: "b1", status: "partial" },
  { id: "ls5", date: "2025-06-06", clientName: "Dr. Bikash Memorial", amount: 32000, salespersonId: "sp3", salespersonName: "Ramesh KC", businessId: "b1", status: "collected" },
];

export const LAB_COLLECTIONS: CollectionRecord[] = [
  { id: "lc1", date: "2025-06-10", clientName: "Valley Diagnostic Center", amount: 92000, salespersonId: "sp1", businessId: "b1", method: "bank_transfer" },
  { id: "lc2", date: "2025-06-08", clientName: "Greenlife Clinic", amount: 45000, salespersonId: "sp2", businessId: "b1", method: "cash" },
  { id: "lc3", date: "2025-06-06", clientName: "Dr. Bikash Memorial", amount: 32000, salespersonId: "sp3", businessId: "b1", method: "cheque" },
  { id: "lc4", date: "2025-06-05", clientName: "Nepal Corporate Health", amount: 80000, salespersonId: "sp2", businessId: "b1", method: "bank_transfer" },
];

// ─────────────────────────────────────────────────────────────────
// TASK MESSAGES
// ─────────────────────────────────────────────────────────────────
export const TASK_MESSAGES: TaskMessage[] = [
  // Factory Task (Boiler)
  { id: "tm1", taskId: "tk4", senderId: "m2", senderName: "Rajesh Thapa", senderRole: "manager", message: "Please schedule the annual boiler and generator maintenance inspection for this week.", timestamp: "2026-06-09T09:00:00", read: true },
  { id: "tm2", taskId: "tk4", senderId: "fs1", senderName: "Prakash Adhikari", senderRole: "staff", message: "Noted. I've contacted the maintenance vendor. Inspection scheduled for June 16.", timestamp: "2026-06-09T10:30:00", read: true },
  { id: "tm3", taskId: "tk4", senderId: "m2", senderName: "Rajesh Thapa", senderRole: "manager", message: "Good. Make sure Machine B is prioritized as it showed irregular pressure last week.", timestamp: "2026-06-09T11:00:00", read: true },
  { id: "tm4", taskId: "tk4", senderId: "fs1", senderName: "Prakash Adhikari", senderRole: "staff", message: "Confirmed. Machine B first on June 16 morning. Parts are already ordered.", timestamp: "2026-06-10T08:00:00", read: false },
  // Lab Task (Mega Builders Follow Up) - wait tk6 is factory? Mega Builders is Factory!
  { id: "tm5", taskId: "tk6", senderId: "m2", senderName: "Rajesh Thapa", senderRole: "manager", message: "Mega Builders NPR 12L outstanding — 3rd missed commitment. Escalate immediately. Call MD today.", timestamp: "2026-06-01T08:30:00", read: true },
  { id: "tm6", taskId: "tk6", senderId: "fs1", senderName: "Prakash Adhikari", senderRole: "salesperson", message: "Called MD Suresh Basnet. He says funds are being released from their bank loan. Promises payment by June 15.", timestamp: "2026-06-01T14:00:00", read: true },
  { id: "tm7", taskId: "tk6", senderId: "m2", senderName: "Rajesh Thapa", senderRole: "manager", message: "Not acceptable. We need at least NPR 5L by June 10 as partial. Document this in writing.", timestamp: "2026-06-02T09:00:00", read: true },
  { id: "tm8", taskId: "tk6", senderId: "fs1", senderName: "Prakash Adhikari", senderRole: "salesperson", message: "Meeting done. They agreed to NPR 4L by June 10. Written commitment received via email.", timestamp: "2026-06-03T16:00:00", read: false },
  // Lab task mock message
  { id: "tm9", taskId: "tk1", senderId: "m1", senderName: "Sita Sharma", senderRole: "manager", message: "Bir Hospital payments are pending. Any updates?", timestamp: "2026-06-10T10:00:00", read: true },
];

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "danger", title: "Critical Aging Alert", message: "Lab 90+ day receivables exceed 20% threshold. City Hospital NPR 3.2L at risk.", time: "5 min ago", read: false, businessId: "b1", businessType: "laboratory" },
  { id: "n2", type: "warning", title: "Hotel Occupancy Drop", message: "Grand Executive Hotel occupancy at 55% — below 60% threshold.", time: "18 min ago", read: false, businessId: "b4", businessType: "hotel" },
  { id: "n3", type: "success", title: "Rent Collection Complete", message: "CityView Apartments collected 97% of June rent.", time: "1 hr ago", read: false, businessId: "b3", businessType: "apartment" },
  { id: "n4", type: "warning", title: "Factory Collection Risk", message: "Mega Builders missed 3rd payment commitment. NPR 12L outstanding.", time: "3 hrs ago", read: true, businessId: "b2", businessType: "factory" },
  { id: "n5", type: "info", title: "Target Achievement", message: "Sita Gurung exceeded both sales and collection targets this month.", time: "5 hrs ago", read: true, businessId: "b1", businessType: "laboratory" },
];

export const WHATSAPP_MESSAGES: WhatsAppMessage[] = [
  { id: "w1", type: "collection_reminder", recipient: "Dr. Ram Poudel", recipientRole: "Hospital Admin", phone: "+977 9801111001", message: "Dear Dr. Poudel, this is a reminder that NPR 8.2L remains outstanding on your account with Shrestha Diagnostics Lab. Please arrange payment at your earliest convenience.", status: "delivered", time: "10:30 AM", businessId: "b1", businessType: "laboratory" },
  { id: "w2", type: "rent_reminder", recipient: "Bikash Maharjan", recipientRole: "Tenant", phone: "+977 9803333003", message: "Dear Mr. Maharjan, your June rent of NPR 48,000 for Unit 201 is overdue. Please clear the outstanding amount.", status: "sent", time: "09:15 AM", businessId: "b3", businessType: "apartment" },
  { id: "w3", type: "target_reminder", recipient: "Ramesh KC", recipientRole: "Sales Representative", phone: "+977 9802222003", message: "Hi Ramesh, you are at 80% of your collection target with 20 days remaining. Focus on Mega Builders and Outside Valley accounts.", status: "read", time: "08:00 AM", businessId: "b1", businessType: "laboratory" },
  { id: "w4", type: "escalation", recipient: "Rajesh Thapa", recipientRole: "Factory Manager", phone: "+977 9801234502", message: "ESCALATION: Mega Builders factory account NPR 12L — 3 missed commitments. Owner review required.", status: "delivered", time: "Yesterday", businessId: "b2", businessType: "factory" },
  { id: "w5", type: "daily_summary", recipient: "Rabindra Shrestha", recipientRole: "Owner", phone: "+977 9801000001", message: "Daily Summary — Jun 10: Revenue NPR 12.4L | Collections NPR 8.9L | 3 critical alerts | 14 open tasks", status: "read", time: "Yesterday", businessType: "laboratory" },
  { id: "w6", type: "monthly_summary", recipient: "Rabindra Shrestha", recipientRole: "Owner", phone: "+977 9801000001", message: "May Portfolio: Revenue NPR 2.05Cr | Profit NPR 83.7L | Collection 88% | Top: Factory | Alert: Hotel occupancy", status: "delivered", time: "Jun 1", businessType: "laboratory" },
];

export const AI_INSIGHTS: AIInsight[] = [
  { id: "ai1", type: "summary", title: "Portfolio Performance — June", description: "Total portfolio revenue NPR 2.09 Cr. Factory and Lab driving growth. Hotel revenue declining due to low season occupancy (55%).", businessName: "Portfolio", impact: "high", createdAt: "2025-06-10" },
  { id: "ai2", type: "risk", title: "Lab: Critical Aging Exposure", description: "NPR 5.2L in 90+ bucket (28% of receivables). City Hospital and Mega Builders Health Camp require immediate escalation.", businessId: "b1", businessName: "Shrestha Diagnostics Lab", impact: "high", createdAt: "2025-06-10" },
  { id: "ai3", type: "opportunity", title: "Apartment NOI Improvement", description: "Vacant Unit 202 and maintenance Unit 302 represent NPR 73K/month revenue opportunity if resolved by July.", businessId: "b3", businessName: "CityView Apartments", impact: "medium", createdAt: "2025-06-09" },
  { id: "ai4", type: "prediction", title: "Month-End Revenue Forecast", description: "Projected portfolio revenue NPR 2.12 Cr. Lab forecast NPR 49L, Factory NPR 86L, Apartment NPR 21L, Hotel NPR 56L.", businessName: "Portfolio", impact: "medium", createdAt: "2025-06-10" },
];

export const AI_CHAT_RESPONSES: Record<string, string> = {
  "highest aging": "The clients with highest aging receivables are:\n1. **City Hospital** — NPR 8.2L (NPR 3.2L in 90+ bucket)\n2. **Mega Builders Health Camp** — NPR 4.0L (NPR 2.0L in 90+ bucket)\n3. **Nepal Corporate Health** — NPR 3.5L\n\n90+ bucket totals NPR 5.2L — **28% of lab receivables**, exceeding the 20% alert threshold.",
  "below collection target": "Salespersons below collection target:\n- **Hari Bhandari** — 82% (NPR 8.2L gap)\n- **Ramesh KC** — 80% (NPR 1.2L gap)\n- **Bikash Sharma** — 80% (NPR 1.0L gap)\n\nSita Gurung and Anita Tamang are above target.",
  "forecast month-end revenue": "Month-end revenue forecast:\n- Shrestha Diagnostics Lab: **NPR 49L**\n- Shrestha Steelworks: **NPR 86L**\n- CityView Apartments: **NPR 21L** (fixed rent)\n- Grand Executive Hotel: **NPR 56L**\n\n**Total projected: NPR 2.12 Cr**",
  "compare ebitda": "EBITDA by business (June):\n- Factory: **NPR 34L** (40% margin)\n- Laboratory: **NPR 17.3L** (35.7% margin)\n- Hotel: **NPR 21L** (38.2% margin)\n- Apartments: **NPR 13L** (61.9% margin)\n\nApartments has highest margin; Factory contributes most absolute EBITDA.",
  "90+ bucket": "Clients in 90+ day bucket:\n| Client | Amount | Salesperson |\n| City Hospital | NPR 3.2L | Hari Bhandari |\n| Mega Builders Health Camp | NPR 2.0L | Ramesh KC |\n\n**Total 90+ exposure: NPR 5.2L** — Critical alert triggered.",
  "collection risk": "High collection risk accounts:\n1. **Mega Builders** (Factory) — 78% default probability, NPR 12L outstanding, 3 missed commitments\n2. **City Hospital** (Lab) — 65% risk, NPR 8.2L, no payment in 87 days\n3. **Bikash Maharjan** (Apartment) — NPR 48K overdue rent, notice period active",
  "outstanding": "Total outstanding receivables: **NPR 46.2L** across portfolio.\n- Laboratory: NPR 18.5L\n- Factory: NPR 22L\n- Apartments: NPR 1.2L\n- Hotel: NPR 4.5L",
  "default": "I understand EBITDA, YTD, collections, aging, revenue, targets, closing stock, NOI, and RevPAR. Try:\n- \"Show highest aging clients\"\n- \"Which salesperson is below collection target?\"\n- \"Forecast month-end revenue\"\n- \"Compare EBITDA across businesses\"\n- \"Show clients in 90+ bucket\"\n- \"Predict collection risk\"",
};

// Portfolio-level computed helpers
export function getPortfolioKPIs() {
  const totalRevenue = BUSINESSES.reduce((a, b) => a + b.revenue, 0);
  const totalProfit = BUSINESSES.reduce((a, b) => a + b.profit, 0);
  const totalEbitda = BUSINESSES.reduce((a, b) => a + b.ebitda, 0);
  const ytdRevenue = BUSINESSES.reduce((a, b) => a + b.ytdRevenue, 0);
  const ytdProfit = BUSINESSES.reduce((a, b) => a + b.ytdProfit, 0);
  const collectionTarget = BUSINESSES.reduce((a, b) => a + b.collectionTarget, 0);
  const collectionAchieved = BUSINESSES.reduce((a, b) => a + b.collectionAchieved, 0);
  const outstanding = BUSINESSES.reduce((a, b) => a + b.outstandingReceivables, 0);
  const cashPosition = BUSINESSES.reduce((a, b) => a + b.cashPosition, 0);
  const revenueTarget = BUSINESSES.reduce((a, b) => a + b.revenueTarget, 0);
  const aging90plus = AGING_DATA.reduce((a, r) => a + r.days90plus, 0);
  return {
    totalRevenue, totalProfit, totalEbitda, ytdRevenue, ytdProfit,
    collectionAchievementPct: Math.round((collectionAchieved / collectionTarget) * 100),
    salesAchievementPct: Math.round((totalRevenue / revenueTarget) * 100),
    outstanding, cashPosition, aging90plus,
    agingExposurePct: outstanding > 0 ? Math.round((aging90plus / outstanding) * 100) : 0,
  };
}

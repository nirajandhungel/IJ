import type {
  ProductionRecord, FactoryClient, FactoryInvoice, FactorySalesperson, TaskMessage,
} from "../types";

// ──────────────────────────────────────────────────────────────────
// FACTORY SALESPERSONS
// ──────────────────────────────────────────────────────────────────
export const FACTORY_SALESPEOPLE: FactorySalesperson[] = [
  {
    id: "fs1", name: "Prakash Adhikari", phone: "+977 9851001001", region: "Kathmandu Valley",
    avatar: "PA", status: "active",
    salesTarget: 3000000, collectionTarget: 2500000,
    salesAchieved: 2850000, collectionAchieved: 2200000,
    clientCount: 5, activeOrders: 3, outstanding: 650000,
  },
  {
    id: "fs2", name: "Nisha Tamang", phone: "+977 9851001002", region: "Birgunj / Hetauda",
    avatar: "NT", status: "active",
    salesTarget: 2500000, collectionTarget: 2000000,
    salesAchieved: 2720000, collectionAchieved: 2100000,
    clientCount: 4, activeOrders: 2, outstanding: 620000,
  },
  {
    id: "fs3", name: "Deepak Rai", phone: "+977 9851001003", region: "Pokhara / Western",
    avatar: "DR", status: "active",
    salesTarget: 2000000, collectionTarget: 1800000,
    salesAchieved: 1680000, collectionAchieved: 1320000,
    clientCount: 3, activeOrders: 1, outstanding: 360000,
  },
  {
    id: "fs4", name: "Sunita Karki", phone: "+977 9851001004", region: "Eastern Region",
    avatar: "SK", status: "active",
    salesTarget: 1800000, collectionTarget: 1500000,
    salesAchieved: 1250000, collectionAchieved: 980000,
    clientCount: 3, activeOrders: 2, outstanding: 270000,
  },
];

// ──────────────────────────────────────────────────────────────────
// FACTORY CLIENTS
// ──────────────────────────────────────────────────────────────────
export const FACTORY_CLIENTS: FactoryClient[] = [
  { id: "fc1", name: "Mega Builders Pvt. Ltd.", contactPerson: "Suresh Basnet", phone: "+977 9801100001", city: "Kathmandu", assignedSalespersonId: "fs1", assignedSalesperson: "Prakash Adhikari", totalOrders: 8, totalRevenue: 4200000, totalCollected: 2600000, outstanding: 1600000, riskLevel: "critical", lastOrderDate: "2026-05-20", status: "active" },
  { id: "fc2", name: "Himalayan Infrastructure", contactPerson: "Rajan Poudel", phone: "+977 9801100002", city: "Kathmandu", assignedSalespersonId: "fs1", assignedSalesperson: "Prakash Adhikari", totalOrders: 5, totalRevenue: 2850000, totalCollected: 2550000, outstanding: 300000, riskLevel: "medium", lastOrderDate: "2026-06-05", status: "active" },
  { id: "fc3", name: "Valley Construction Co.", contactPerson: "Anita Shrestha", phone: "+977 9801100003", city: "Lalitpur", assignedSalespersonId: "fs2", assignedSalesperson: "Nisha Tamang", totalOrders: 6, totalRevenue: 3100000, totalCollected: 2800000, outstanding: 300000, riskLevel: "low", lastOrderDate: "2026-06-08", status: "active" },
  { id: "fc4", name: "Eastern Developers", contactPerson: "Bikash Lama", phone: "+977 9801100004", city: "Biratnagar", assignedSalespersonId: "fs3", assignedSalesperson: "Deepak Rai", totalOrders: 3, totalRevenue: 1680000, totalCollected: 1320000, outstanding: 360000, riskLevel: "high", lastOrderDate: "2026-05-10", status: "active" },
  { id: "fc5", name: "Pokhara Steel Corp.", contactPerson: "Ritu Gurung", phone: "+977 9801100005", city: "Pokhara", assignedSalespersonId: "fs3", assignedSalesperson: "Deepak Rai", totalOrders: 2, totalRevenue: 850000, totalCollected: 700000, outstanding: 150000, riskLevel: "low", lastOrderDate: "2026-06-01", status: "active" },
  { id: "fc6", name: "Janakpur Road Works", contactPerson: "Mohan KC", phone: "+977 9801100006", city: "Janakpur", assignedSalespersonId: "fs4", assignedSalesperson: "Sunita Karki", totalOrders: 4, totalRevenue: 1250000, totalCollected: 980000, outstanding: 270000, riskLevel: "medium", lastOrderDate: "2026-05-28", status: "active" },
  { id: "fc7", name: "Capital City Builders", contactPerson: "Priya Mathema", phone: "+977 9801100007", city: "Kathmandu", assignedSalespersonId: "fs2", assignedSalesperson: "Nisha Tamang", totalOrders: 4, totalRevenue: 2100000, totalCollected: 1900000, outstanding: 200000, riskLevel: "low", lastOrderDate: "2026-06-09", status: "active" },
];

// ──────────────────────────────────────────────────────────────────
// FACTORY INVOICES (for collections aging)
// ──────────────────────────────────────────────────────────────────
export const FACTORY_INVOICES: FactoryInvoice[] = [
  { id: "fi1", clientId: "fc1", clientName: "Mega Builders", invoiceNumber: "FAC-2026-0845", date: "2026-02-15", dueDate: "2026-03-15", amount: 800000, paid: 0, outstanding: 800000, status: "overdue", product: "TMT Rods 12mm", salespersonId: "fs1" },
  { id: "fi2", clientId: "fc1", clientName: "Mega Builders", invoiceNumber: "FAC-2026-0912", date: "2026-04-01", dueDate: "2026-05-01", amount: 600000, paid: 0, outstanding: 600000, status: "overdue", product: "Steel Billets", salespersonId: "fs1" },
  { id: "fi3", clientId: "fc1", clientName: "Mega Builders", invoiceNumber: "FAC-2026-0988", date: "2026-05-20", dueDate: "2026-06-20", amount: 200000, paid: 0, outstanding: 200000, status: "pending", product: "Wire Rods", salespersonId: "fs1" },
  { id: "fi4", clientId: "fc2", clientName: "Himalayan Infrastructure", invoiceNumber: "FAC-2026-0990", date: "2026-05-25", dueDate: "2026-06-25", amount: 300000, paid: 0, outstanding: 300000, status: "pending", product: "TMT Rods 16mm", salespersonId: "fs1" },
  { id: "fi5", clientId: "fc3", clientName: "Valley Construction", invoiceNumber: "FAC-2026-0965", date: "2026-05-28", dueDate: "2026-06-28", amount: 300000, paid: 150000, outstanding: 150000, status: "partial", product: "Wire Rods", salespersonId: "fs2" },
  { id: "fi6", clientId: "fc3", clientName: "Valley Construction", invoiceNumber: "FAC-2026-1001", date: "2026-06-08", dueDate: "2026-07-08", amount: 150000, paid: 150000, outstanding: 0, status: "paid", product: "TMT Rods 12mm", salespersonId: "fs2" },
  { id: "fi7", clientId: "fc4", clientName: "Eastern Developers", invoiceNumber: "FAC-2026-0940", date: "2026-04-10", dueDate: "2026-05-10", amount: 360000, paid: 0, outstanding: 360000, status: "overdue", product: "Steel Billets", salespersonId: "fs3" },
  { id: "fi8", clientId: "fc5", clientName: "Pokhara Steel Corp.", invoiceNumber: "FAC-2026-0975", date: "2026-05-31", dueDate: "2026-06-30", amount: 150000, paid: 0, outstanding: 150000, status: "pending", product: "Wire Rods", salespersonId: "fs3" },
  { id: "fi9", clientId: "fc6", clientName: "Janakpur Road Works", invoiceNumber: "FAC-2026-0958", date: "2026-05-05", dueDate: "2026-06-05", amount: 270000, paid: 100000, outstanding: 170000, status: "partial", product: "TMT Rods 12mm", salespersonId: "fs4" },
  { id: "fi10", clientId: "fc7", clientName: "Capital City Builders", invoiceNumber: "FAC-2026-1010", date: "2026-06-09", dueDate: "2026-07-09", amount: 200000, paid: 200000, outstanding: 0, status: "paid", product: "TMT Rods 16mm", salespersonId: "fs2" },
];

// ──────────────────────────────────────────────────────────────────
// PRODUCTION RECORDS
// ──────────────────────────────────────────────────────────────────
export const PRODUCTION_RECORDS: ProductionRecord[] = [
  {
    id: "pr1", productName: "TMT Rods 12mm", quantityProduced: 48, unit: "MT",
    rawMaterialsUsed: [{ name: "Steel Billets", quantity: 52, unit: "MT" }, { name: "Binding Wire", quantity: 0.5, unit: "MT" }],
    productionCost: 3120000, date: "2026-06-10", shift: "morning",
    batchNumber: "BATCH-JUN-001", qualityGrade: "A", operatorName: "Ram Thapa", machineUtilization: 88,
    notes: "Clean batch. No defects.",
  },
  {
    id: "pr2", productName: "Wire Rods", quantityProduced: 32, unit: "MT",
    rawMaterialsUsed: [{ name: "Steel Billets", quantity: 35, unit: "MT" }],
    productionCost: 2080000, date: "2026-06-09", shift: "afternoon",
    batchNumber: "BATCH-JUN-002", qualityGrade: "A", operatorName: "Sita Rai", machineUtilization: 82,
  },
  {
    id: "pr3", productName: "TMT Rods 16mm", quantityProduced: 38, unit: "MT",
    rawMaterialsUsed: [{ name: "Steel Billets", quantity: 42, unit: "MT" }, { name: "Binding Wire", quantity: 0.3, unit: "MT" }],
    productionCost: 2660000, date: "2026-06-08", shift: "morning",
    batchNumber: "BATCH-JUN-003", qualityGrade: "B", operatorName: "Ram Thapa", machineUtilization: 76,
    notes: "Minor surface irregularities — graded B. Acceptable for commercial use.",
  },
  {
    id: "pr4", productName: "TMT Rods 12mm", quantityProduced: 55, unit: "MT",
    rawMaterialsUsed: [{ name: "Steel Billets", quantity: 60, unit: "MT" }],
    productionCost: 3575000, date: "2026-06-07", shift: "night",
    batchNumber: "BATCH-JUN-004", qualityGrade: "A", operatorName: "Bikash KC", machineUtilization: 92,
  },
  {
    id: "pr5", productName: "Steel Billets", quantityProduced: 80, unit: "MT",
    rawMaterialsUsed: [{ name: "Iron Scrap", quantity: 90, unit: "MT" }, { name: "Coal", quantity: 12, unit: "MT" }],
    productionCost: 4800000, date: "2026-06-06", shift: "morning",
    batchNumber: "BATCH-JUN-005", qualityGrade: "A", operatorName: "Sita Rai", machineUtilization: 95,
    notes: "Record output for June.",
  },
  {
    id: "pr6", productName: "Wire Rods", quantityProduced: 25, unit: "MT",
    rawMaterialsUsed: [{ name: "Steel Billets", quantity: 28, unit: "MT" }],
    productionCost: 1625000, date: "2026-06-05", shift: "afternoon",
    batchNumber: "BATCH-JUN-006", qualityGrade: "C", operatorName: "Bikash KC", machineUtilization: 65,
    notes: "Machine downtime in afternoon. Grade C — reprocessing required for 4 MT.",
  },
  {
    id: "pr7", productName: "TMT Rods 12mm", quantityProduced: 42, unit: "MT",
    rawMaterialsUsed: [{ name: "Steel Billets", quantity: 46, unit: "MT" }],
    productionCost: 2730000, date: "2026-06-04", shift: "morning",
    batchNumber: "BATCH-JUN-007", qualityGrade: "A", operatorName: "Ram Thapa", machineUtilization: 85,
  },
  {
    id: "pr8", productName: "TMT Rods 16mm", quantityProduced: 30, unit: "MT",
    rawMaterialsUsed: [{ name: "Steel Billets", quantity: 33, unit: "MT" }],
    productionCost: 2100000, date: "2026-06-03", shift: "night",
    batchNumber: "BATCH-JUN-008", qualityGrade: "B", operatorName: "Bikash KC", machineUtilization: 79,
  },
];

// ──────────────────────────────────────────────────────────────────
// TASK MESSAGES (2-way chat per task)
// ──────────────────────────────────────────────────────────────────
export const TASK_MESSAGES: TaskMessage[] = [
  // Task tk4 — Boiler inspection
  { id: "tm1", taskId: "tk4", senderId: "m2", senderName: "Rajesh Thapa", senderRole: "manager", message: "Please schedule the annual boiler and generator maintenance inspection for this week.", timestamp: "2026-06-09T09:00:00", read: true },
  { id: "tm2", taskId: "tk4", senderId: "fs1", senderName: "Prakash Adhikari", senderRole: "staff", message: "Noted. I've contacted the maintenance vendor. Inspection scheduled for June 16.", timestamp: "2026-06-09T10:30:00", read: true },
  { id: "tm3", taskId: "tk4", senderId: "m2", senderName: "Rajesh Thapa", senderRole: "manager", message: "Good. Make sure Machine B is prioritized as it showed irregular pressure last week.", timestamp: "2026-06-09T11:00:00", read: true },
  { id: "tm4", taskId: "tk4", senderId: "fs1", senderName: "Prakash Adhikari", senderRole: "staff", message: "Confirmed. Machine B first on June 16 morning. Parts are already ordered.", timestamp: "2026-06-10T08:00:00", read: false },
  // Task tk6 — Mega Builders collection
  { id: "tm5", taskId: "tk6", senderId: "m2", senderName: "Rajesh Thapa", senderRole: "manager", message: "Mega Builders NPR 12L outstanding — 3rd missed commitment. Escalate immediately. Call MD today.", timestamp: "2026-06-01T08:30:00", read: true },
  { id: "tm6", taskId: "tk6", senderId: "fs1", senderName: "Prakash Adhikari", senderRole: "salesperson", message: "Called MD Suresh Basnet. He says funds are being released from their bank loan. Promises payment by June 15.", timestamp: "2026-06-01T14:00:00", read: true },
  { id: "tm7", taskId: "tk6", senderId: "m2", senderName: "Rajesh Thapa", senderRole: "manager", message: "Not acceptable. We need at least NPR 5L by June 10 as partial. Document this in writing.", timestamp: "2026-06-02T09:00:00", read: true },
  { id: "tm8", taskId: "tk6", senderId: "fs1", senderName: "Prakash Adhikari", senderRole: "salesperson", message: "Meeting done. They agreed to NPR 4L by June 10. Written commitment received via email.", timestamp: "2026-06-03T16:00:00", read: false },
];

// ──────────────────────────────────────────────────────────────────
// COMPUTED HELPERS
// ──────────────────────────────────────────────────────────────────
export function getFactoryKPIs() {
  const totalProduced = PRODUCTION_RECORDS.reduce((s, r) => s + r.quantityProduced, 0);
  const avgMachineUtil = Math.round(PRODUCTION_RECORDS.reduce((s, r) => s + r.machineUtilization, 0) / PRODUCTION_RECORDS.length);
  const totalProductionCost = PRODUCTION_RECORDS.reduce((s, r) => s + r.productionCost, 0);
  const totalInvoiced = FACTORY_INVOICES.reduce((s, i) => s + i.amount, 0);
  const totalCollected = FACTORY_INVOICES.reduce((s, i) => s + i.paid, 0);
  const totalOutstanding = FACTORY_INVOICES.reduce((s, i) => s + i.outstanding, 0);
  const overdueAmount = FACTORY_INVOICES.filter(i => i.status === "overdue").reduce((s, i) => s + i.outstanding, 0);
  const openOrders = FACTORY_CLIENTS.reduce((s, c) => s + c.totalOrders, 0);

  // Aging buckets
  const today = new Date("2026-06-11");
  const aging = { current: 0, d30: 0, d60: 0, d90: 0, d90plus: 0 };
  FACTORY_INVOICES.filter(i => i.outstanding > 0).forEach(i => {
    const due = new Date(i.dueDate);
    const days = Math.floor((today.getTime() - due.getTime()) / 86400000);
    if (days <= 0) aging.current += i.outstanding;
    else if (days <= 30) aging.d30 += i.outstanding;
    else if (days <= 60) aging.d60 += i.outstanding;
    else if (days <= 90) aging.d90 += i.outstanding;
    else aging.d90plus += i.outstanding;
  });

  return {
    totalProduced, avgMachineUtil, totalProductionCost, totalInvoiced,
    totalCollected, totalOutstanding, overdueAmount, openOrders, aging,
  };
}

export function getProductionByProduct() {
  const map: Record<string, number> = {};
  PRODUCTION_RECORDS.forEach(r => {
    map[r.productName] = (map[r.productName] ?? 0) + r.quantityProduced;
  });
  return Object.entries(map).map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty);
}

export function getMonthlyProduction() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const values = [312, 298, 335, 321, 348, 350]; // MT mock
  return months.map((m, i) => ({ month: m, produced: values[i] }));
}

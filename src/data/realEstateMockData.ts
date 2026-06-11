import type {
  ApartmentUnit, ClientVisit, RealEstateSalesperson, ApartmentExpense, ClientFeedbackForm,
} from "../types";

// ──────────────────────────────────────────────────────────────────
// REAL ESTATE SALESPERSONS
// ──────────────────────────────────────────────────────────────────
export const RE_SALESPEOPLE: RealEstateSalesperson[] = [
  {
    id: "rs1", name: "Arun Shrestha", phone: "+977 9841001001", email: "arun@realestate.com",
    avatar: "AS", joinDate: "2022-01-15", status: "active",
    totalSales: 4, totalRevenue: 48500000,
    visitsThisMonth: 12, conversionsThisMonth: 2, conversionRate: 16.7,
    assignedApartments: ["apt1", "apt2", "apt3"],
  },
  {
    id: "rs2", name: "Priya Maharjan", phone: "+977 9841001002", email: "priya@realestate.com",
    avatar: "PM", joinDate: "2022-06-10", status: "active",
    totalSales: 3, totalRevenue: 38200000,
    visitsThisMonth: 9, conversionsThisMonth: 1, conversionRate: 11.1,
    assignedApartments: ["apt4", "apt5", "apt6"],
  },
  {
    id: "rs3", name: "Roshan Tamang", phone: "+977 9841001003", email: "roshan@realestate.com",
    avatar: "RT", joinDate: "2023-03-20", status: "active",
    totalSales: 2, totalRevenue: 22000000,
    visitsThisMonth: 7, conversionsThisMonth: 1, conversionRate: 14.3,
    assignedApartments: ["apt7", "apt8"],
  },
];

// ──────────────────────────────────────────────────────────────────
// APARTMENT UNITS (FOR SALE — NOT RENT)
// ──────────────────────────────────────────────────────────────────
export const APARTMENT_UNITS: ApartmentUnit[] = [
  {
    id: "apt1",
    name: "Block A – Flat 101",
    unitNumber: "A-101",
    floor: 1,
    type: "2BHK",
    area: 1050,
    totalValue: 12500000,
    status: "sold",
    amenities: ["Parking", "CCTV", "Water Tank", "Power Backup"],
    salespersonId: "rs1",
    salespersonName: "Arun Shrestha",
    clientName: "Rajendra Thapa",
    clientPhone: "+977 9801234567",
    clientId: "cl1",
    saleDate: "2026-01-15",
    installments: [
      { number: 1, amount: 4500000, dueDate: "2026-01-15", paidDate: "2026-01-15", paidAmount: 4500000, status: "paid", paymentMethod: "bank_transfer", notes: "Initial payment on sale date" },
      { number: 2, amount: 4000000, dueDate: "2026-04-15", paidDate: "2026-04-10", paidAmount: 4000000, status: "paid", paymentMethod: "cheque", notes: "Paid 5 days early" },
      { number: 3, amount: 4000000, dueDate: "2026-07-15", paidAmount: 0, status: "pending", notes: "Final installment due July 2026" },
    ],
    paidAmount: 8500000,
    remainingBalance: 4000000,
    visitCount: 4,
    remarksNotes: "Client very satisfied. Final installment expected on time.",
    progressStatus: "ready",
    constructionPct: 100,
  },
  {
    id: "apt2",
    name: "Block A – Flat 102",
    unitNumber: "A-102",
    floor: 1,
    type: "3BHK",
    area: 1400,
    totalValue: 16800000,
    status: "sold",
    amenities: ["Parking", "CCTV", "Water Tank", "Power Backup", "Gym"],
    salespersonId: "rs1",
    salespersonName: "Arun Shrestha",
    clientName: "Sita Pradhan",
    clientPhone: "+977 9801234568",
    clientId: "cl2",
    saleDate: "2026-02-20",
    installments: [
      { number: 1, amount: 6000000, dueDate: "2026-02-20", paidDate: "2026-02-20", paidAmount: 6000000, status: "paid", paymentMethod: "bank_transfer" },
      { number: 2, amount: 5500000, dueDate: "2026-05-20", paidAmount: 2000000, status: "partial", paymentMethod: "cash", notes: "Partial payment received. Remaining NPR 35L promised by June 30" },
      { number: 3, amount: 5300000, dueDate: "2026-08-20", paidAmount: 0, status: "pending" },
    ],
    paidAmount: 8000000,
    remainingBalance: 8800000,
    visitCount: 6,
    remarksNotes: "Client requested payment extension for 2nd installment.",
    progressStatus: "ready",
    constructionPct: 100,
  },
  {
    id: "apt3",
    name: "Block A – Flat 201",
    unitNumber: "A-201",
    floor: 2,
    type: "2BHK",
    area: 1080,
    totalValue: 13000000,
    status: "reserved",
    amenities: ["Parking", "CCTV", "Water Tank", "Power Backup"],
    salespersonId: "rs1",
    salespersonName: "Arun Shrestha",
    clientName: "Bikash Rai",
    clientPhone: "+977 9801234569",
    clientId: "cl3",
    installments: [
      { number: 1, amount: 2000000, dueDate: "2026-06-30", paidDate: "2026-06-05", paidAmount: 2000000, status: "paid", paymentMethod: "bank_transfer", notes: "Token payment received" },
      { number: 2, amount: 5500000, dueDate: "2026-09-30", paidAmount: 0, status: "pending" },
      { number: 3, amount: 5500000, dueDate: "2026-12-31", paidAmount: 0, status: "pending" },
    ],
    paidAmount: 2000000,
    remainingBalance: 11000000,
    visitCount: 3,
    remarksNotes: "Token money received. Agreement to be signed.",
    progressStatus: "finishing",
    constructionPct: 92,
  },
  {
    id: "apt4",
    name: "Block B – Flat 101",
    unitNumber: "B-101",
    floor: 1,
    type: "1BHK",
    area: 680,
    totalValue: 8500000,
    status: "available",
    amenities: ["Parking", "CCTV", "Water Tank"],
    salespersonId: "rs2",
    salespersonName: "Priya Maharjan",
    installments: [
      { number: 1, amount: 3000000, dueDate: "", paidAmount: 0, status: "pending" },
      { number: 2, amount: 2750000, dueDate: "", paidAmount: 0, status: "pending" },
      { number: 3, amount: 2750000, dueDate: "", paidAmount: 0, status: "pending" },
    ],
    paidAmount: 0,
    remainingBalance: 8500000,
    visitCount: 5,
    progressStatus: "finishing",
    constructionPct: 88,
  },
  {
    id: "apt5",
    name: "Block B – Flat 201",
    unitNumber: "B-201",
    floor: 2,
    type: "3BHK",
    area: 1500,
    totalValue: 18500000,
    status: "sold",
    amenities: ["Parking", "CCTV", "Water Tank", "Power Backup", "Gym", "Clubhouse"],
    salespersonId: "rs2",
    salespersonName: "Priya Maharjan",
    clientName: "Dr. Anuja Karki",
    clientPhone: "+977 9801234570",
    clientId: "cl4",
    saleDate: "2025-11-01",
    installments: [
      { number: 1, amount: 7000000, dueDate: "2025-11-01", paidDate: "2025-11-01", paidAmount: 7000000, status: "paid", paymentMethod: "bank_transfer" },
      { number: 2, amount: 6000000, dueDate: "2026-02-01", paidDate: "2026-01-28", paidAmount: 6000000, status: "paid", paymentMethod: "cheque" },
      { number: 3, amount: 5500000, dueDate: "2026-05-01", paidDate: "2026-05-05", paidAmount: 5500000, status: "paid", paymentMethod: "bank_transfer", notes: "All installments complete" },
    ],
    paidAmount: 18500000,
    remainingBalance: 0,
    visitCount: 8,
    remarksNotes: "Fully paid. Handover completed. Happy client — referral expected.",
    progressStatus: "ready",
    constructionPct: 100,
  },
  {
    id: "apt6",
    name: "Block B – Flat 301 (Penthouse)",
    unitNumber: "B-301",
    floor: 3,
    type: "penthouse",
    area: 2200,
    totalValue: 28000000,
    status: "available",
    amenities: ["Private Terrace", "Parking x2", "CCTV", "Water Tank", "Power Backup", "Gym", "Clubhouse", "Solar Panel"],
    salespersonId: "rs2",
    salespersonName: "Priya Maharjan",
    installments: [
      { number: 1, amount: 10000000, dueDate: "", paidAmount: 0, status: "pending" },
      { number: 2, amount: 9000000, dueDate: "", paidAmount: 0, status: "pending" },
      { number: 3, amount: 9000000, dueDate: "", paidAmount: 0, status: "pending" },
    ],
    paidAmount: 0,
    remainingBalance: 28000000,
    visitCount: 2,
    remarksNotes: "High-value unit. Serious inquiry from 1 HNI client.",
    progressStatus: "finishing",
    constructionPct: 95,
  },
  {
    id: "apt7",
    name: "Block C – Flat 101",
    unitNumber: "C-101",
    floor: 1,
    type: "studio",
    area: 480,
    totalValue: 6200000,
    status: "available",
    amenities: ["Parking", "CCTV", "Water Tank"],
    salespersonId: "rs3",
    salespersonName: "Roshan Tamang",
    installments: [
      { number: 1, amount: 2200000, dueDate: "", paidAmount: 0, status: "pending" },
      { number: 2, amount: 2000000, dueDate: "", paidAmount: 0, status: "pending" },
      { number: 3, amount: 2000000, dueDate: "", paidAmount: 0, status: "pending" },
    ],
    paidAmount: 0,
    remainingBalance: 6200000,
    visitCount: 7,
    progressStatus: "under_construction",
    constructionPct: 70,
  },
  {
    id: "apt8",
    name: "Block C – Flat 201",
    unitNumber: "C-201",
    floor: 2,
    type: "2BHK",
    area: 1100,
    totalValue: 13500000,
    status: "sold",
    amenities: ["Parking", "CCTV", "Water Tank", "Power Backup"],
    salespersonId: "rs3",
    salespersonName: "Roshan Tamang",
    clientName: "Suresh Lama",
    clientPhone: "+977 9801234571",
    clientId: "cl5",
    saleDate: "2026-03-10",
    installments: [
      { number: 1, amount: 5000000, dueDate: "2026-03-10", paidDate: "2026-03-10", paidAmount: 5000000, status: "paid", paymentMethod: "bank_transfer" },
      { number: 2, amount: 4500000, dueDate: "2026-06-10", paidAmount: 1500000, status: "partial", paymentMethod: "cash", notes: "Partial. NPR 30L still outstanding — overdue by 1 day" },
      { number: 3, amount: 4000000, dueDate: "2026-09-10", paidAmount: 0, status: "pending" },
    ],
    paidAmount: 6500000,
    remainingBalance: 7000000,
    visitCount: 5,
    remarksNotes: "2nd installment overdue. Follow-up required.",
    progressStatus: "ready",
    constructionPct: 100,
  },
];

// ──────────────────────────────────────────────────────────────────
// CLIENT VISITS
// ──────────────────────────────────────────────────────────────────
export const CLIENT_VISITS: ClientVisit[] = [
  {
    id: "cv1", clientName: "Rajendra Thapa", clientPhone: "+977 9801234567",
    visitDate: "2026-01-10", salespersonId: "rs1", salespersonName: "Arun Shrestha",
    apartmentId: "apt1", apartmentName: "Block A – Flat 101",
    feedback: "interested", notes: "Very interested in the 2BHK layout. Concerned about parking.", liked: "Floor plan, natural lighting, location", disliked: "Parking space is small",
    followUpDate: "2026-01-12", followUpRequested: false, statusAfterVisit: "booked",
  },
  {
    id: "cv2", clientName: "Meera Joshi", clientPhone: "+977 9801234572",
    visitDate: "2026-06-05", salespersonId: "rs1", salespersonName: "Arun Shrestha",
    apartmentId: "apt3", apartmentName: "Block A – Flat 201",
    feedback: "negotiating", notes: "Client wants 5% discount on total price. Budget NPR 1.2Cr.", liked: "Location, construction quality", disliked: "Price is slightly high",
    budgetFeedback: "Budget up to NPR 1.25 Cr", followUpDate: "2026-06-15", followUpRequested: true, statusAfterVisit: "negotiating",
  },
  {
    id: "cv3", clientName: "Anil Gupta", clientPhone: "+977 9801234573",
    visitDate: "2026-06-08", salespersonId: "rs2", salespersonName: "Priya Maharjan",
    apartmentId: "apt4", apartmentName: "Block B – Flat 101",
    feedback: "not_interested", notes: "Client felt unit too small for family of 4.", liked: "Price, location", disliked: "Space is too limited, no gym",
    followUpRequested: false, statusAfterVisit: "dropped",
  },
  {
    id: "cv4", clientName: "Kamala Gurung", clientPhone: "+977 9801234574",
    visitDate: "2026-06-09", salespersonId: "rs2", salespersonName: "Priya Maharjan",
    apartmentId: "apt6", apartmentName: "Block B – Flat 301 (Penthouse)",
    feedback: "interested", notes: "HNI client. Very impressed with terrace and city view.", liked: "Private terrace, city view, premium finishes", disliked: "Price high but within budget",
    budgetFeedback: "Can go up to NPR 3 Cr", followUpDate: "2026-06-18", followUpRequested: true, statusAfterVisit: "negotiating",
  },
  {
    id: "cv5", clientName: "Rajan KC", clientPhone: "+977 9801234575",
    visitDate: "2026-06-10", salespersonId: "rs3", salespersonName: "Roshan Tamang",
    apartmentId: "apt7", apartmentName: "Block C – Flat 101",
    feedback: "follow_up_required", notes: "Brought parents for second opinion. Parents need to visit again.", liked: "Price, studio layout", disliked: "Under construction — wants to see finished unit",
    followUpDate: "2026-06-20", followUpRequested: true, statusAfterVisit: "negotiating",
  },
  {
    id: "cv6", clientName: "Sunita Rai", clientPhone: "+977 9801234576",
    visitDate: "2026-06-11", salespersonId: "rs1", salespersonName: "Arun Shrestha",
    apartmentId: "apt3", apartmentName: "Block A – Flat 201",
    feedback: "interested", notes: "Second visit. Very likely to book soon.", liked: "All aspects, ready for handover soon", disliked: "Wants lift speed improved",
    budgetFeedback: "Budget exactly NPR 1.3 Cr", followUpDate: "2026-06-14", followUpRequested: true, statusAfterVisit: "negotiating",
  },
  {
    id: "cv7", clientName: "Prakash Thakur", clientPhone: "+977 9801234577",
    visitDate: "2026-06-03", salespersonId: "rs2", salespersonName: "Priya Maharjan",
    apartmentId: "apt4", apartmentName: "Block B – Flat 101",
    feedback: "negotiating", notes: "Investor buyer. Interested in rental yield potential after purchase.", liked: "Location near main road", disliked: "Wants bigger kitchen",
    budgetFeedback: "Investor — flexible budget", followUpDate: "2026-06-17", followUpRequested: true, statusAfterVisit: "negotiating",
  },
  {
    id: "cv8", clientName: "Deepa Manandhar", clientPhone: "+977 9801234578",
    visitDate: "2026-05-28", salespersonId: "rs3", salespersonName: "Roshan Tamang",
    apartmentId: "apt7", apartmentName: "Block C – Flat 101",
    feedback: "not_interested", notes: "Not ready to purchase yet. Will revisit in 6 months.", liked: "Price is affordable", disliked: "Too early stage of construction",
    followUpRequested: false, statusAfterVisit: "dropped",
  },
];

// ──────────────────────────────────────────────────────────────────
// APARTMENT EXPENSES
// ──────────────────────────────────────────────────────────────────
export const APARTMENT_EXPENSES: ApartmentExpense[] = [
  { id: "ae1", apartmentId: "apt1", apartmentName: "Block A – Flat 101", category: "maintenance", description: "Interior paint touch-up before handover", amount: 25000, date: "2026-01-08", vendor: "Ravi Painters", approvedBy: "Anita Sharma" },
  { id: "ae2", apartmentId: "apt2", apartmentName: "Block A – Flat 102", category: "construction", description: "Tile work completion — bathrooms", amount: 85000, date: "2026-02-10", vendor: "Rajesh Construction", approvedBy: "Anita Sharma" },
  { id: "ae3", apartmentId: "apt3", apartmentName: "Block A – Flat 201", category: "construction", description: "Electrical wiring final phase", amount: 62000, date: "2026-05-15", vendor: "Patel Electricals", approvedBy: "Anita Sharma" },
  { id: "ae4", apartmentId: "apt4", apartmentName: "Block B – Flat 101", category: "marketing", description: "Social media ad campaign — June", amount: 15000, date: "2026-06-01", vendor: "Digital Nepal", approvedBy: "Anita Sharma" },
  { id: "ae5", apartmentId: "apt6", apartmentName: "Block B – Flat 301 (Penthouse)", category: "marketing", description: "Luxury property brochure printing (500 units)", amount: 35000, date: "2026-06-03", vendor: "PrintPlus Kathmandu", approvedBy: "Anita Sharma" },
  { id: "ae6", apartmentId: "apt7", apartmentName: "Block C – Flat 101", category: "construction", description: "Plumbing installation — ground floor", amount: 120000, date: "2026-05-20", vendor: "Nepal Plumbing Co.", approvedBy: "Anita Sharma" },
  { id: "ae7", apartmentId: "apt8", apartmentName: "Block C – Flat 201", category: "legal", description: "Property registration fees — land office", amount: 180000, date: "2026-03-12", vendor: "Land Revenue Office", approvedBy: "Anita Sharma" },
  { id: "ae8", apartmentId: "apt5", apartmentName: "Block B – Flat 201", category: "utilities", description: "Water and electricity connection setup", amount: 45000, date: "2025-10-15", vendor: "NEA & KUKL", approvedBy: "Anita Sharma" },
];

// ──────────────────────────────────────────────────────────────────
// CLIENT FEEDBACK FORMS (public submissions)
// ──────────────────────────────────────────────────────────────────
export const FEEDBACK_FORMS: ClientFeedbackForm[] = [
  {
    id: "ff1", clientName: "Nirmala Shrestha", clientPhone: "+977 9811234567",
    visitDate: "2026-06-08", apartmentId: "apt4", apartmentName: "Block B – Flat 101",
    liked: "Modern design and great location close to schools",
    disliked: "Would prefer more storage space",
    interestLevel: "very_interested", budgetFeedback: "NPR 85–90 lakhs is my range",
    followUpRequested: true, submittedAt: "2026-06-08T15:30:00",
  },
  {
    id: "ff2", clientName: "Gopal Rijal", clientPhone: "+977 9811234568",
    visitDate: "2026-06-10", apartmentId: "apt7", apartmentName: "Block C – Flat 101",
    liked: "Affordable price, good security", disliked: "Still under construction",
    interestLevel: "somewhat_interested", budgetFeedback: "Around NPR 60-65 lakhs",
    followUpRequested: true, submittedAt: "2026-06-10T11:00:00",
  },
  {
    id: "ff3", clientName: "Prabha Limbu", clientPhone: "+977 9811234569",
    visitDate: "2026-06-11", apartmentId: "apt6", apartmentName: "Block B – Flat 301 (Penthouse)",
    liked: "Stunning terrace view, luxury finishes, private feel",
    disliked: "None — exceeded expectations",
    interestLevel: "very_interested", budgetFeedback: "Budget up to NPR 3 Cr",
    followUpRequested: true, submittedAt: "2026-06-11T14:20:00",
  },
];

// ──────────────────────────────────────────────────────────────────
// COMPUTED HELPERS
// ──────────────────────────────────────────────────────────────────
export function getRealEstateKPIs() {
  const total = APARTMENT_UNITS.length;
  const sold = APARTMENT_UNITS.filter((a) => a.status === "sold").length;
  const available = APARTMENT_UNITS.filter((a) => a.status === "available").length;
  const reserved = APARTMENT_UNITS.filter((a) => a.status === "reserved").length;
  const totalRevenuePotential = APARTMENT_UNITS.reduce((s, a) => s + a.totalValue, 0);
  const totalRevenueGenerated = APARTMENT_UNITS.reduce((s, a) => s + a.paidAmount, 0);
  const totalPending = APARTMENT_UNITS.filter(a => a.status === "sold" || a.status === "reserved")
    .reduce((s, a) => s + a.remainingBalance, 0);
  const totalVisits = CLIENT_VISITS.length;
  const conversions = CLIENT_VISITS.filter(v => v.statusAfterVisit === "booked").length;
  const conversionRate = totalVisits > 0 ? Math.round((conversions / totalVisits) * 100) : 0;
  const overdueInstallments = APARTMENT_UNITS.flatMap(a => a.installments).filter(i => i.status === "overdue" || (i.status === "partial" && new Date(i.dueDate) < new Date())).length;
  return {
    total, sold, available, reserved, totalRevenuePotential, totalRevenueGenerated, totalPending,
    totalVisits, conversions, conversionRate, overdueInstallments,
  };
}

export function getTopSalesperson(): RealEstateSalesperson {
  return RE_SALESPEOPLE.reduce((top, sp) => sp.totalRevenue > top.totalRevenue ? sp : top, RE_SALESPEOPLE[0]);
}

export function getMostVisitedApartment(): ApartmentUnit {
  return APARTMENT_UNITS.reduce((top, a) => a.visitCount > top.visitCount ? a : top, APARTMENT_UNITS[0]);
}

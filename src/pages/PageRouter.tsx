import React from "react";
import type { Page } from "../types";
import { useAppStore } from "../store/useAppStore";
import Dashboard from "./dashboard/Dashboard";
import ManagerDashboard from "./crm/ManagerDashboard";
import SalespersonApp from "./crm/salesperson/SalespersonApp";
import StaffDashboard from "./roles/StaffDashboard";
import LabPages from "./laboratory/LabPages";
import FactoryPages from "./factory/FactoryPages";
import ApartmentPages from "./apartment/ApartmentPages";
import HotelPages from "./hotel/HotelPages";
import Tasks from "./tasks/Tasks";
import DataEntry from "./ops/DataEntry";
import WhatsApp from "./whatsapp/WhatsApp";
import Notifications from "./notifications/Notifications";
import AIIntelligence from "./ai/AIIntelligence";
import Reports from "./reports/Reports";
import Settings from "./settings/Settings";

export default function PageRouter() {
  const currentPage = useAppStore((s) => s.currentPage);

  if (currentPage === "dashboard") return <Dashboard />;
  if (currentPage === "manager-dashboard") return <ManagerDashboard />;
  if (currentPage === "salesperson-dashboard") return <SalespersonApp />;
  if (currentPage === "staff-dashboard") return <StaffDashboard />;
  if (currentPage.startsWith("lab-")) return <LabPages page={currentPage} />;
  if (currentPage.startsWith("factory-")) return <FactoryPages page={currentPage} />;
  if (currentPage.startsWith("apartment-")) return <ApartmentPages page={currentPage} />;
  if (currentPage.startsWith("hotel-")) return <HotelPages page={currentPage} />;
  if (currentPage === "ops-tasks") return <Tasks />;
  if (currentPage === "ops-dataentry") return <DataEntry />;
  if (currentPage === "ops-whatsapp") return <WhatsApp />;
  if (currentPage === "ops-notifications") return <Notifications />;
  if (currentPage === "intel-ai") return <AIIntelligence />;
  if (currentPage === "intel-reports") return <Reports />;
  if (currentPage === "settings") return <Settings />;

  return <Dashboard />;
}

import React from "react";
import type { Page } from "../../types";
import FacOverview from "./FacOverview";
import FacProduction from "./FacProduction";
import FacInventory from "./FacInventory";
import FacOrders from "./FacOrders";
import FacRevenue from "./FacRevenue";
import FacCollections from "./FacCollections";
import FacSalespersons from "./FacSalespersons";
import FacTargets from "./FacTargets";
import FacTasks from "./FacTasks";
import FacReports from "./FacReports";

interface Props { page: Page; }

export default function FactoryPages({ page }: Props) {
  if (page === "factory-overview")      return <FacOverview />;
  if (page === "factory-production")    return <FacProduction />;
  if (page === "factory-inventory")     return <FacInventory />;
  if (page === "factory-orders")        return <FacOrders />;
  if (page === "factory-revenue")       return <FacRevenue />;
  if (page === "factory-collections")   return <FacCollections />;
  if (page === "factory-salespersons")  return <FacSalespersons />;
  if (page === "factory-targets")       return <FacTargets />;
  if (page === "factory-tasks")         return <FacTasks />;
  if (page === "factory-reports")       return <FacReports />;
  return <FacOverview />;
}

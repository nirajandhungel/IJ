import React from "react";
import type { Page } from "../../types";
import { BUSINESSES } from "../../data/mockData";
import Tasks from "../tasks/Tasks";
import REDashboard from "./REDashboard";
import REProperties from "./REProperties";
import RESales from "./RESales";
import REClients from "./REClients";
import REPayments from "./REPayments";
import RETeam from "./RETeam";
import REExpenses from "./REExpenses";
import REReports from "./REReports";
import REFeedbackForm from "./REFeedbackForm";
import BusinessPageShell from "../../components/shared/BusinessPageShell";

const BIZ = BUSINESSES.find((b) => b.id === "b3")!;

interface Props { page: Page; }

export default function ApartmentPages({ page }: Props) {
  if (page === "apartment-overview") return <REDashboard />;
  if (page === "apartment-properties") return <REProperties />;
  if (page === "apartment-sales") return <RESales />;
  if (page === "apartment-clients") return <REClients />;
  if (page === "apartment-payments") return <REPayments />;
  if (page === "apartment-team") return <RETeam />;
  if (page === "apartment-expenses") return <REExpenses />;
  if (page === "apartment-reports") return <REReports />;
  if (page === "apartment-feedback") return <REFeedbackForm />;
  if (page === "apartment-tasks") {
    return (
      <BusinessPageShell business={BIZ}>
        <div className="-mx-5 -mt-5">
          <Tasks businessId={BIZ.id} embedded />
        </div>
      </BusinessPageShell>
    );
  }
  return <REDashboard />;
}

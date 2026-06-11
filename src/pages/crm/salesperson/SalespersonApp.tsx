import React from "react";
import { useAppStore } from "../../../store/useAppStore";
import QuickActionFAB, { SP_QUICK_ACTIONS } from "../../../components/crm/QuickActionFAB";
import MobileBottomNav from "../../../components/crm/MobileBottomNav";
import SalespersonHome from "./SalespersonHome";
import ClientList from "./ClientList";
import ClientProfile from "./ClientProfile";
import AddSale from "./AddSale";
import AddCollection from "./AddCollection";
import VisitReportForm from "./VisitReportForm";
import SalespersonPerformance from "./SalespersonPerformance";

export default function SalespersonApp() {
  const { crmView, setCrmView, currentUser } = useAppStore();
  const isFormView = ["add-sale", "add-collection", "visit"].includes(crmView);

  const handleFabAction = (id: string) => {
    if (id === "add-sale") setCrmView("add-sale");
    else if (id === "add-collection") setCrmView("add-collection");
    else if (id === "visit") setCrmView("visit");
    else if (id === "followup") setCrmView("visit");
    else if (id === "add-client") setCrmView("clients");
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 min-h-0 overflow-hidden relative">
      {/* Content area */}
      <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
        {crmView === "home"        && <SalespersonHome />}
        {crmView === "clients"     && <ClientList />}
        {crmView === "client"      && <ClientProfile />}
        {crmView === "add-sale"    && <AddSale />}
        {crmView === "add-collection" && <AddCollection />}
        {crmView === "visit"       && <VisitReportForm />}
        {crmView === "performance" && <SalespersonPerformance />}
      </div>

      {/* FAB only on non-form views */}
      {!isFormView && (
        <QuickActionFAB actions={SP_QUICK_ACTIONS} onAction={handleFabAction} />
      )}

      {/* Mobile Bottom Nav */}
      {!isFormView && (
        <div className="md:hidden">
          <MobileBottomNav active={crmView} onChange={setCrmView} />
        </div>
      )}
    </div>
  );
}

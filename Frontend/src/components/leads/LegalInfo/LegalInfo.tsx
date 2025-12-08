import { useState } from "react";
import { useLeadContext } from "../../../context/LeadContext";

import LegalInfoNav from "./LegalInfoNav";

// IMPORT ALL COMPONENTS
import LegalDetails from "./LegalDetails";
import DetailsOfAcc from "./DetailsOfAcc";
import BankPrecautions from "./BankPrecautions";
import PropertyOwners from "./PropertyOwners";
import SearchDetails from "./SearchDetails/SearchDetails";
import ChainOfDocuments from "./ChainOfDocuments";
import OtherDocuments from "./OtherDocuments";
import PrimarySecurity from "./PrimarySecurity";
import ColateralSecurity from "./ColateralSecurity";
import Guarantor from "./Guarantor";
import DocumentsReffered from "./DocumentsReffered";
import LegalDocumentsReffered from "./LegalDocumentsReffered";
import ObservationAndRemark from "./ObservationAndRemark";

export default function LegalInfo() {
  const { lead } = useLeadContext();

  

  const [active, setActive] = useState("");

  const renderComponent = () => {
    switch (active) {
      case "legal-details":
        return <LegalDetails />;

      case "details-of-acc":
        return <DetailsOfAcc />;

      case "bank-precautions":
        return <BankPrecautions />;

      case "p/o":
        return <PropertyOwners />;

      case "search-details":
        return <SearchDetails />;

      case "chain-documents":
        return <ChainOfDocuments />;

      case "other-documents":
        return <OtherDocuments />;

      case "prime-security":
        return <PrimarySecurity />;

      case "colateral-security":
        return <ColateralSecurity />;

      case "guarantor":
        return <Guarantor />;

      case "documents-reffered":
        return <DocumentsReffered />;

      case "legal-documents-reffered":
        return <LegalDocumentsReffered />;

      case "observation-remark":
        return <ObservationAndRemark />;

      default:
        return <div className="text-center mt-10">Select a Tab</div>;
    }
  };

return (
  <div className="h-full w-full overflow-x-visible">
    <LegalInfoNav
      active={active}
      setActive={setActive}
      workType={lead?.typeofwork}
    />

    <div className="h-full ml-3 w-full overflow-y-auto overflow-x-visible">
      {renderComponent()}
    </div>
  </div>
);
}

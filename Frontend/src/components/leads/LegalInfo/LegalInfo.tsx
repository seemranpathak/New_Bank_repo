import { useState } from "react";
import { useLeadContext } from "../../../context/LeadContext";

import LegalInfoNav from "./LegalInfoNav";

// IMPORT ALL COMPONENTS
import LegalDetails, { LegalDetails138State } from "./LegalDetails";
import DetailsOfAcc, { DetailsOfAccState } from "./DetailsOfAcc";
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

  // LEGAL DETAILS 138
  const [legalDetails138, setLegalDetails138] = useState<LegalDetails138State[]>([]);
  const [bankPrecautions, setBankPrecautions] = useState<string[]>([]);


  // DETAILS OF ACCOUNT
  const [detailsOfAcc, setDetailsOfAcc] = useState<DetailsOfAccState>({
    acc_details: {
      acc_name: "",
      acc_no: "",
      acc_type: "",
      bank_name: "",
      branch_add: "",
      IFSC_code: "",
      date_cheque_presented: "",
    },
    cheque_details: {
      bank_name: "",
      branch_add: "",
      IFSC_code: "",
      cheque_dated: "",
      cheque_no: "",
      cheque_amount: "",
    },
    returned_memo_details: {
      return_date: "",
      endorsement_details: "",
    },
  });

  const [active, setActive] = useState("");

const handleSave = () => {
  let formatted;

  if (lead?.typeofwork === "138 Matters") {
    // Use the 138-specific structure
    formatted = {
      legal_details: legalDetails138.reduce((acc, curr, index) => {
        acc[index + 1] = curr;
        return acc;
      }, {} as Record<string, LegalDetails138State>),

      account_details: detailsOfAcc,
      bank_precautions: bankPrecautions,
    };
  } else {
    // Default simple output
    formatted = {
      legal_details: {},
      account_details: {},
      bank_precautions: []
    };
  }

  const blob = new Blob([JSON.stringify(formatted, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "legal_info.json";
  link.click();

  URL.revokeObjectURL(url);
};




  const renderComponent = () => {
    switch (active) {
      case "legal-details":
        return <LegalDetails data={legalDetails138} setData={setLegalDetails138} />;

      case "details-of-acc":
        return <DetailsOfAcc data={detailsOfAcc} setData={setDetailsOfAcc} />;

      case "bank-precautions":
        return <BankPrecautions
          data={bankPrecautions}
          setData={setBankPrecautions}
        />;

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

      <button
        className="mt-5 ml-3 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={handleSave}
      >
        Save JSON
      </button>
    </div>
  );
}

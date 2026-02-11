import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

import { useLeadContext } from "../../../context/LeadContext";

import LegalInfoNav from "./LegalInfoNav";
import { supabase } from "../../../supabase";

// IMPORT ALL COMPONENTS
import LegalDetailsVetting, { LegalDetailsVettingState } from "./LegalDetailsVetting";
import LegalDetails138, { LegalDetails138State } from "./LegalDetails138";
import DetailsOfAcc, { DetailsOfAccState } from "./DetailsOfAcc";
import BankPrecautions from "./BankPrecautions";
import SearchDetails, { SearchDetailsState } from "./SearchDetails/SearchDetails";
import ChainOfDocuments, { ChainOfDocumentsState } from "./ChainOfDocuments";
import OtherDocuments, { DocumentRow } from "./OtherDocuments";
import PrimeSecurity, { PrimeImmovableAssets, PrimeMovableAssets } from "./PrimeSecurity";
import ColateralSecurity, { ColateralImmovableAssets, ColateralMovableAssets } from "./ColateralSecurity";
import Guarantor, { GuarantorState } from "./Guarantor";
import DocumentsReffered, { DocumentsRefferedState } from "./DocumentsReffered";
import LegalDocumentsReffered, { LegalDocumentsRefferedState } from "./LegalDocumentsReffered";
import ObservationAndRemark, { ObservationAndRemarksState } from "./ObservationAndRemark";
import PropertyOwners, { PropertyState, OwnerState } from "./PropertyOwners";
import InterimSearchInfo, { InterimSearchInfoState, InterimDocumentInfoState } from "./SearchDetails/InterimSearchInfo";

export default function LegalInfo() {
  const { lead } = useLeadContext();
  // const navigate = useNavigate();

  // STATES
  const [legalDetailsVetting, setLegalDetailsVetting] = useState<LegalDetailsVettingState[]>([]);
  const [legalDetails138, setLegalDetails138] = useState<LegalDetails138State[]>([]);
  const [bankPrecautions, setBankPrecautions] = useState<string[]>([]);
  const [active, setActive] = useState("");
  const [primeImmovableAssets, setPrimeImmovableAssets] = useState<PrimeImmovableAssets[]>([]);
  const [primeMovableAssets, setPrimeMovableAssets] = useState<PrimeMovableAssets[]>([]);
  const [colateralImmovableAssets, setColateralImmovableAssets] = useState<ColateralImmovableAssets[]>([]);
  const [colateralMovableAssets, setColateralMovableAssets] = useState<ColateralMovableAssets[]>([]);
  const [guarantor, setGuarantor] = useState<GuarantorState[]>([]);
  const [documentsReferred, setDocumentsReferred] = useState<DocumentsRefferedState[]>([]);
  const [observationAndRemark, setObservationAndRemark] = useState<ObservationAndRemarksState[]>([]);
  const [legalDocumentsReferred, setLegalDocumentsReffered] = useState<LegalDocumentsRefferedState[]>([]);
  const [property, setProperty] = useState<PropertyState | null>(null);
  const [owner, setOwner] = useState<OwnerState[]>([]);
  const [searchDetails, setSearchDetails] = useState<SearchDetailsState | null>(null);
  const [chainOfDocuments, setChainOfDocuments] = useState<ChainOfDocumentsState[]>([]);
  const [otherDocuments, setOtherDocuments] = useState<DocumentRow[]>([]);
  const [commonDocuments, setCommonDocuments] = useState<DocumentRow[]>([]);
  const [interimSearchInfo, setInterimSearchInfo] = useState<InterimSearchInfoState>({
    search_for: "",
    search_period: 0,
    search_period_from: "",
    search_period_to: "",
    search_SRO_from: "",
    search_SRO: "",
    search_SRO_to: "",
    search_SRO_others: "",
    fee_paid: "",
    fee_amount: "",
    searched_by_name: "",
    searched_by_date: "",
    receipt_no: "",
    searches: [],
  });
  const [interimDocumentInfo, setInterimDocumentInfo] = useState<InterimDocumentInfoState>({
    is_title_clear: "",
    municipal_jurisdiction: "",
  });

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
  const [existingLegalInfo, setExistingLegalInfo] = useState<any>(null);

  // TAB RENDERER
  const renderComponent = () => {
    switch (active) {
      case "legal-details-vetting":
        return <LegalDetailsVetting data={legalDetailsVetting} setData={setLegalDetailsVetting} />;

      case "legal-details-138":
        return <LegalDetails138 data={legalDetails138} setData={setLegalDetails138} />;

      case "details-of-acc":
        return <DetailsOfAcc data={detailsOfAcc} setData={setDetailsOfAcc} />;

      case "bank-precautions":
        return <BankPrecautions data={bankPrecautions} setData={setBankPrecautions} />;

      case "p/o":
        return (
          <PropertyOwners
            ownerData={owner}
            setOwnerData={setOwner}
            propertyData={property}
            setPropertyData={setProperty}
          />
        );

      case "search-details":
        return <SearchDetails data={searchDetails} setData={setSearchDetails} />;

      case "interim-search-details":
        return (
          <InterimSearchInfo
            searchData={interimSearchInfo}
            setSearchData={setInterimSearchInfo}
            documentData={interimDocumentInfo}
            setDocumentData={setInterimDocumentInfo}
          />
        );

      case "chain-documents":
        return <ChainOfDocuments data={chainOfDocuments} setData={setChainOfDocuments} />;

      case "other-documents":
        return (
          <OtherDocuments
            otherDocumentsData={otherDocuments}
            setOtherDocumentsData={setOtherDocuments}
            commonDocumentsData={commonDocuments}
            setCommonDocumentsData={setCommonDocuments}
          />
        );

      case "prime-security":
        return (
          <PrimeSecurity
            primeImmovableData={primeImmovableAssets}
            setPrimeImmovableData={setPrimeImmovableAssets}
            primeMovableData={primeMovableAssets}
            setPrimeMovableData={setPrimeMovableAssets}
          />
        );

      case "colateral-security":
        return (
          <ColateralSecurity
            colateralImmovableData={colateralImmovableAssets}
            setColateralImmovableData={setColateralImmovableAssets}
            colateralMovableData={colateralMovableAssets}
            setColateralMovableData={setColateralMovableAssets}
          />
        );

      case "guarantor":
        return <Guarantor data={guarantor} setData={setGuarantor} />;

      case "documents-reffered":
        return <DocumentsReffered data={documentsReferred} setData={setDocumentsReferred} />;

      case "legal-documents-reffered":
        return <LegalDocumentsReffered data={legalDocumentsReferred} setData={setLegalDocumentsReffered} />;

      case "observation-remark":
        return <ObservationAndRemark data={observationAndRemark} setData={setObservationAndRemark} />;

      default:
        return <div className="text-center mt-10">Select a Tab</div>;
    }
  };

  console.log(interimSearchInfo.searches);

  const saveLegalInfo = async ({
    leadid,
    path,
    value,
  }: {
    leadid: string;
    path: string[];
    value: any;
  }) => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
      throw new Error("Not authenticated");
    }

    const res = await fetch("https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Legalinfo_manager", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        action: "saveLegalInfo",
        leadid,
        path,
        value,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("saveLegalInfo failed:", data);
      throw new Error(data.error || "Failed to save legal info");
    }

    return data;
  };

  const handleSaveJSON = async () => {
    let formatted: any = null;

    // ---------- FORMAT DATA ----------
    if (lead?.typeofwork === "138 Matters") {
      formatted = {
        "report-type": lead.typeofwork,
        legal_details_138: legalDetails138.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, LegalDetails138State>),

        account_details: detailsOfAcc,
        bank_precautions: bankPrecautions,
      };
    } else if (lead?.typeofwork === "Vetting Report") {
      formatted = {
        "report-type": lead.typeofwork,
        "legal-details": legalDetailsVetting.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),

        "prime_security": {
          immovable_assets: primeImmovableAssets.reduce((acc, curr, index) => {
            acc[index + 1] = curr;
            return acc;
          }, {} as Record<string, any>),

          movable_assets: primeMovableAssets.reduce((acc, curr, index) => {
            acc[index + 1] = curr;
            return acc;
          }, {} as Record<string, any>),
        },
        collateral_security: {
          immovable_assets: colateralImmovableAssets.reduce((acc, curr, index) => {
            acc[index + 1] = curr;
            return acc;
          }, {} as Record<string, any>),

          movable_assets: colateralMovableAssets.reduce((acc, curr, index) => {
            acc[index + 1] = curr;
            return acc;
          }, {} as Record<string, any>),
        },

        guarantor: guarantor.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),

        documents_referred: documentsReferred.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),

        legal_documents_referred: legalDocumentsReferred.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),

        observation_and_remark: observationAndRemark.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),

        bank_precautions: bankPrecautions,
      };
    } else if (lead?.typeofwork === "Interim Search Report") {
      // --- C. ATOMIC SAVE ---
      const interimPayload = {
        "report-type": lead.typeofwork,

        owners: owner.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),

        property: property ?? {
          address: "",
          east: "",
          west: "",
          north: "",
          south: "",
        },

        is_title_clear: interimDocumentInfo,
        bank_precautions: bankPrecautions,

        search: {
          search_for: interimSearchInfo.search_for,
          search_period: interimSearchInfo.search_period,
          search_period_from: interimSearchInfo.search_period_from,
          search_period_to: interimSearchInfo.search_period_to,
          search_SRO: interimSearchInfo.search_SRO,
          search_SRO_from: interimSearchInfo.search_SRO_from,
          search_SRO_to: interimSearchInfo.search_SRO_to,
          search_SRO_others: interimSearchInfo.search_SRO_others,
          fee_paid: interimSearchInfo.fee_paid,
          fee_amount: interimSearchInfo.fee_amount,
          searched_by_name: interimSearchInfo.searched_by_name,
          searched_by_date: interimSearchInfo.searched_by_date,
          receipt_no: interimSearchInfo.receipt_no,
        },

        searches: interimSearchInfo.searches.reduce((acc, row, index) => {
          acc[index + 1] = row;
          return acc;
        }, {} as Record<string, any>),
      };

      formatted = {
        ...(existingLegalInfo || {}),
        ...interimPayload,
      };

      await saveLegalInfo({
        leadid: String(lead.leadid),
        path: [],
        value: formatted,
      });

      setExistingLegalInfo(formatted);
    } else {
      formatted = {
        "report-type": lead?.typeofwork,
        owners: owner.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),
        property: property ?? {
          address: "",
          east: "",
          west: "",
          north: "",
          south: "",
        },
        search: searchDetails ?? {
          search_for: "",
          search_period_from: "",
          search_period_to: "",
          search_SRO_from: "",
          search_SRO_to: "",
          search_SRO_others: "",
          fee_paid: "",
          fee_amount: "",
          searched_by_name: "",
          searched_by_date: "",
          receipt_no: "",
        },
        searches: searchDetails?.searches.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),
        chain_of_documents: chainOfDocuments.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),
        other_documents: otherDocuments.reduce((acc, curr, index) => {
          acc[index + 1] = curr;
          return acc;
        }, {} as Record<string, any>),
        common_documents: commonDocuments.reduce((acc, row, index) => {
          acc[String(index + 1)] = {
            document_date: row.document_date,
            seen: row.seen,
            original_or_copy: row.original_copy,
            document_type: row.document_type,
            reference_no: row.reference_no,
            authority_type: row.authority_type,
            authority_name: row.authority_name,
          };
          return acc;
        }, {} as Record<string, any>),
        bank_precautions: bankPrecautions,
      };
    }

    // ---------- HARD GUARDS ----------
    if (!lead?.leadid) {
      alert("Invalid lead");
      return;
    }

    if (!formatted || Object.keys(formatted).length === 0) {
      alert("Nothing to save");
      return;
    }

    // ---------- API CALL ----------
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.access_token) {
        alert("Not authenticated");
        return;
      }

      const response = await fetch("https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Legalinfo_manager", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          action: "saveLegalInfo",
          leadid: lead.leadid,
          path: [],
          value: formatted,
        }),
      });

      console.log(formatted);
      const result = await response.json();

      if (!response.ok) {
        console.error("Save failed:", result);
        alert(result.error || "Failed to save legal info");
        return;
      }

      alert("Legal info saved successfully");
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("Something went wrong");
    }
  };

  // --- Hydration / Fetch Legal Info ---
  useEffect(() => {
    if (!lead?.leadid) return;

    let isMounted = true;

    const hydrateCommon = (dbData: any) => {
      setBankPrecautions(dbData.bank_precautions ?? []);
      setOwner(Object.values(dbData.owners ?? {}));
      setProperty(dbData.property ?? null);
    };

    const hydrateInterimSearch = (dbData: any) => {
      if (dbData.is_title_clear) {
        setInterimDocumentInfo(dbData.is_title_clear);
      }

      const mergedSearchInfo = {
        ...(dbData.search ?? {}),
        searches: Object.values(dbData.searches ?? {}),
      };

      if (dbData.search || dbData.searches) {
        setInterimSearchInfo((prev) => ({ ...prev, ...mergedSearchInfo }));
      }
    };

    const hydrateVetting = (dbData: any) => {
      if (dbData["legal-details"]) {
        setLegalDetailsVetting(Object.values(dbData["legal-details"]));
      }
      if (dbData["prime_security"]?.immovable_assets) {
        setPrimeImmovableAssets(Object.values(dbData["prime_security"].immovable_assets));
      }
      if (dbData["prime_security"]?.movable_assets) {
        setPrimeMovableAssets(Object.values(dbData["prime_security"].movable_assets));
      }
      if (dbData["collateral_security"]?.immovable_assets) {
        setColateralImmovableAssets(Object.values(dbData["collateral_security"].immovable_assets));
      }
      if (dbData["collateral_security"]?.movable_assets) {
        setColateralMovableAssets(Object.values(dbData["collateral_security"].movable_assets));
      }
      if (dbData.guarantor) {
        setGuarantor(Object.values(dbData.guarantor));
      }
      if (dbData.documents_referred) {
        setDocumentsReferred(Object.values(dbData.documents_referred));
      }
      if (dbData.legal_documents_referred) {
        setLegalDocumentsReffered(Object.values(dbData.legal_documents_referred));
      }
      if (dbData.observation_and_remark) {
        setObservationAndRemark(Object.values(dbData.observation_and_remark));
      }
    };

    const hydrate138 = (dbData: any) => {
      if (dbData.legal_details_138) {
        setLegalDetails138(Object.values(dbData.legal_details_138));
      }
      if (dbData.account_details) {
        setDetailsOfAcc(dbData.account_details);
      }
    };

    const hydrateDefault = (dbData: any) => {
      if (dbData.search) setSearchDetails({ ...dbData.search, searches: Object.values(dbData.searches ?? {}) });
      if (dbData.chain_of_documents) setChainOfDocuments(Object.values(dbData.chain_of_documents));
      if (dbData.other_documents) setOtherDocuments(Object.values(dbData.other_documents));
      if (dbData.common_documents) setCommonDocuments(Object.values(dbData.common_documents));
    };

    const fetchLegalInfo = async () => {
      const { data, error } = await supabase
        .from("Leads")
        .select("legalinfo")
        .eq("leadid", lead.leadid)
        .single();

      if (error) {
        console.error("Failed to fetch legal info:", error);
        return;
      }

      if (!data?.legalinfo) return;

      const dbData = data.legalinfo;

      if (!isMounted) return;

      setExistingLegalInfo(dbData);

      // Hydrate common
      hydrateCommon(dbData);

      // Hydrate based on work type
      switch (lead.typeofwork) {
        case "Interim Search Report":
          hydrateInterimSearch(dbData);
          break;

        case "Vetting Report":
          hydrateVetting(dbData);
          break;

        case "138 Matters":
          hydrate138(dbData);
          break;

        default:
          hydrateDefault(dbData);
          break;
      }
    };

    fetchLegalInfo();

    return () => {
      isMounted = false;
    };
  }, [lead?.leadid, lead?.typeofwork]);

  return (
    <div className="h-full w-full overflow-x-visible relative">
      <LegalInfoNav active={active} setActive={setActive} workType={lead?.typeofwork} />

      <div className="h-full ml-3 w-full overflow-y-auto overflow-x-visible">{renderComponent()}</div>

      <button className="mt-5 ml-3 px-4 py-2 bg-blue-600 text-white rounded" onClick={handleSaveJSON}>
        Save
      </button>

      <button
        className="mt-5 ml-3 px-4 py-2 bg-green-500 text-white rounded"
        onClick={() => window.open(`/interim-certificate/:${lead?.leadid}`)}
      >
        Generate
      </button>

      <button
        className="mt-5 ml-3 px-4 py-2 bg-gray-500 text-white rounded"
        onClick={() => window.open(`/interim-search-report/:${lead?.leadid}`)}
      >
        Generate
      </button>

      <button
        className="mt-5 ml-3 px-4 py-2 bg-gray-500 text-white rounded"
        onClick={() => window.open(`/special-report-on-title/:${lead?.leadid}`)}
      >
        Generate
      </button>
    </div>
  );
}

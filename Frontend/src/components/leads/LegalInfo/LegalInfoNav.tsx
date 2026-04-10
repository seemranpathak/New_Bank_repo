import { useEffect } from "react"
import { motion } from "framer-motion";

export interface LegalInfoNavProps {
  active: string;
  setActive: (tab: string) => void;
  workType: string | null | undefined;
}



export default function LegalInfoNav({ active, setActive, workType }: LegalInfoNavProps) {
  const allTabs = [
    { id: "legal-details-138", label: "Legal Details" },
    { id: "legal-details-vetting", label: "Legal Details" },
    { id: "p/o", label: "Property / Owners" },
    { id: "details-of-acc", label: "Details of Account" },
    { id: "search-details", label: "Search Details" },
    { id: "interim-search-details", label: "Search Details" },
    { id: "chain-documents", label: "Chain of Documents" },
    { id: "other-documents", label: "Other Documents" },
    { id: "prime-security", label: "Prime Security" },
    { id: "colateral-security", label: "Collateral Security" },
    { id: "guarantor", label: "Guarantor" },
    { id: "documents-reffered", label: "Documents Reffered" },
    { id: "legal-documents-reffered", label: "Legal Documents Reffered" },
    { id: "observation-remark", label: "Observation & Remark" },
    { id: "bank-precautions", label: "Bank Precautions" },
  ];

const tabsByWorkType: Record<string, string[]> = {
  // -------------------------------------------------------
  // WORK TYPES THAT REQUIRE FULL TITLE / SEARCH REPORT FLOW
  // -------------------------------------------------------
  "Interim Search Report": [
    "p/o",
    "interim-search-details",
    "bank-precautions",
  ],

  "Second Opinion on Title": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  "Title Complete Report": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  "Takeover": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  "Vetting Report": [
    "legal-details-vetting",
    "prime-security",
    "colateral-security",
    "guarantor",
    "documents-reffered",
    "legal-documents-reffered",
    "observation-remark",
    "bank-precautions",
  ],

  "Supplementary": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  // -------------------------------------------------------
  // CASES / DISPUTES
  // -------------------------------------------------------
  "138 Matters": [
    "legal-details-138",
    "details-of-acc",
    "bank-precautions",
  ],

  "Case Filings": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  "SERFESI Matters": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  // -------------------------------------------------------
  // DOCUMENT RELATED WORK
  // -------------------------------------------------------
  "Draft Document": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  "Notary & Attestation": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  // -------------------------------------------------------
  // REGISTRATION WORK
  // -------------------------------------------------------
  "Registration": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  // -------------------------------------------------------
  // DEFAULT FALLBACK IF UNKNOWN
  // -------------------------------------------------------
  "NOI": [
    "p/o",
    "search-details",
    "chain-documents",
    "other-documents",
    "bank-precautions",
  ],

  "": [
    "legal-details",
    "other-documents",
  ],
};


  const allowedTabs = tabsByWorkType[workType ?? "Legal"] || [];

  const visibleTabs = allTabs.filter((t) => allowedTabs.includes(t.id));

  useEffect(() => {
    if (visibleTabs.length > 0) {
      setActive(visibleTabs[0].id);  // auto-select first tab
    }
  }, [workType]);

  return (
    <div className="w-full ml-3 flex justify-center items-center mt-5 mx-auto border-b text-[15px]">
      <nav className="w-full h-[50px] flex mx-auto">
        {visibleTabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative border px-5 text-[15px] rounded-t-lg transition-all duration-300 
              ${active === tab.id
                ? "bg-indigo-600 text-white"
                : "card-theme text-gray-700 hover:bg-indigo-600 hover:text-white"}`}
          >
            {tab.label}

            {active === tab.id && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-3 left-0 right-0 h-[1px] w-[30%] card-theme rounded-full mx-auto"
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            )}
          </motion.button>
        ))}
      </nav>
    </div>
  );
}

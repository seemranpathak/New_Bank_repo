import { useState } from "react";
import Searches from "./Searches";
import SearchInfo, { SearchInfoState } from "./SearchInfo";
import DocumentInfo, { DocumentInfoState } from "./DocumentInfo";
import PropertyInfo, { PropertyInfoState } from "./PropertyInfo";

export interface SearchRow {
  search_type: string;
  plot_no: number | string;
  village_name: string;
  taluka: string;
  district: string;
  fees: number | string;
}

interface FormState {
  searches: SearchRow[];
  searchInfo: SearchInfoState;
  propertyInfo: PropertyInfoState;
  documentInfo: DocumentInfoState;
}

export default function SearchDetails() {
  const [form, setForm] = useState<FormState>({
    searches: [],
    searchInfo: {
      search_carried_for: "",
      search_period_years: "",
      period_from: "",
      period_to: "",
      sro: "",
      sro_from: "",
      sro_to: "",
      sro_other: "",
      fee_paid: "",
      fee_details: "",
      clerk_name: "",
      search_date: "",
      receipt_no: "",
    },
    propertyInfo: {
      certified_copy_required: "",
      purchased_from: "",
      title_clear: "",
      property_status: "",
      municipal_authority: "",
      society_formed: "",
    },
    documentInfo: {
      shareCertificates: [],
      ocRecords: [],
      sharedCertificateIssued: "",
      ocReceived: "",
      confirmingParty: "",
      chainDocumentsMissing: "",
      deathOfOwner: "",
      specificDocuments: "",
    },
  });

  const updateSection = <K extends keyof FormState>(
    section: K,
    data: Partial<FormState[K]>
  ) => {
    setForm(prev => ({
      ...prev,
      [section]: section === "searches" ? data : { ...prev[section], ...data },
    }));
  };

  const handleSave = () => {
    console.log("FINAL JSON:", form);
  };

  return (
    <div className="w-full min-h-[100vh] text-[15px] text-gray-700">
      <Searches
        data={form.searches}
        setData={(data) => updateSection("searches", data)}
      />

      <div className="mt-10">
        <SearchInfo
          data={form.searchInfo}
          setData={(val) => updateSection("searchInfo", val)}
        />

        <div className="w-full mt-10 flex justify-between">
          <PropertyInfo
            data={form.propertyInfo}
            setData={(d) => updateSection("propertyInfo", d)}
          />

          <DocumentInfo
            data={form.documentInfo}
            setData={(d) => updateSection("documentInfo", d)}
          />
        </div>
      </div>

      <div className="flex justify-center w-full mt-10">
        <button
          onClick={handleSave}
          className="bg-green-500 px-5 py-2 text-white rounded hover:bg-green-600"
        >
          Save
        </button>
      </div>
    </div>
  );
}

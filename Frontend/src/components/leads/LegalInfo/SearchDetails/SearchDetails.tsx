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

// STATE INTERFACES MATCH BLUEPRINT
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

    propertyInfo: {
      certified_copy_required: "",
      certified_copy_details: {
        applied: "",
        received: "",
        application_date: "",
        applicant_name: "",
      },
    
      purchased_from: "",
      purchased_from_name: "",
    
      is_title_clear: "",
      title_clear_details: {
        advocate_firm_name: "",
        date_of_LSR: "",
      },
    
      property_status: "",
      municipal_jurisdiction: "",
    
      is_society_formed: "",
      society_details: {
        society_name: "",
        society_registration_date: "",
      },
    },
    

    documentInfo: {
      share_certificate_issued: "",
      share_certificates: [], // dynamic array for multiple certificates
      OC_details: [], // dynamic array for OC records
      confirming_party: "",
      missing_chain_documents: "",
      death_of_owner: "",
      specific_documents: "",
      OC_received: "",
    },
  });

  const updateSection = <K extends keyof FormState>(
    section: K,
    data: Partial<FormState[K]>
  ) => {
    setForm((prev) => ({
      ...prev,
      [section]: section === "searches" ? data : { ...prev[section], ...data },
    }));
  };

  // TRANSFORM TO BLUEPRINT JSON (FINAL)
  const transformToFinalJSON = (state: FormState) => {
    const { searchInfo, propertyInfo, documentInfo, searches } = state;

    return {
      search: {
        search_for: searchInfo.search_for || "",
        search_period: {
          search_period_from: searchInfo.search_period_from || "",
          search_period_to: searchInfo.search_period_to || "",
        },
        search_SRO: {
          search_SRO_from: searchInfo.search_SRO_from || "",
          search_SRO_to: searchInfo.search_SRO_to || "",
          search_SRO_others: searchInfo.search_SRO_others || "",
        },
        search_fee: {
          paid: searchInfo.fee_paid || "",
          amount: Number(searchInfo.fee_amount || 0),
        },
        searched_by: {
          name: searchInfo.searched_by_name || "",
          date: searchInfo.searched_by_date || "",
          receipt_no: Number(searchInfo.receipt_no || 0),
        },
        certified_true_copy: {
          applied: propertyInfo.certified_copy_details?.applied || "",
          received: propertyInfo.certified_copy_details?.received || "",
          application_date: propertyInfo.certified_copy_details?.application_date|| "",
          applicant_name: propertyInfo.certified_copy_details?.applicant_name || "",
        },
        property_purchased: {
          purchased_from: propertyInfo.purchased_from || "",
          purchased_from_name: propertyInfo.purchased_from_name || "",
        },
        title_clear: {
          is_title_clear: propertyInfo.is_title_clear || "",
          advocate_firm_name: propertyInfo.title_clear_details?.advocate_firm_name || "",
          date_of_LSR: propertyInfo.title_clear_details?.date_of_LSR || "",
        },
        property_status: propertyInfo.property_status || "",
        property_municipal_jurisdiction:
          propertyInfo.municipal_jurisdiction || "",
        society_details: {
          is_society_formed: propertyInfo.is_society_formed || "",
          society_name: propertyInfo.society_details?.society_name || "",
          registration_date: propertyInfo.society_details?.society_registration_date || "",
        },
        share_certificate: documentInfo.share_certificates[0] || {
          share_certificate_issued: "",
          share_certificate_no: 0,
          date_of_issue: "",
          distinctive_no: { from: 0, to: 0 },
        },
        OC_details: documentInfo.OC_details[0] || {
          OC_received: "",
          receipt_date: "",
        },
        confirming_party: documentInfo.confirming_party || "",
        missing_chain_documents: documentInfo.missing_chain_documents || "",
        death_of_owner: documentInfo.death_of_owner || "",
        specific_documents: documentInfo.specific_documents || "",
      },
      searches: Object.fromEntries(
        searches.map((row, i) => [
          String(i + 1),
          {
            search_type: row.search_type || "",
            plot_no: Number(row.plot_no || 0),
            village_name: row.village_name || "",
            taluka: row.taluka || "",
            district: row.district || "",
            fees: Number(row.fees || 0),
          },
        ])
      ),
    };
  };

  const downloadJSON = (data: any) => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "final-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = () => {
    const finalJSON = transformToFinalJSON(form);
    downloadJSON(finalJSON);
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

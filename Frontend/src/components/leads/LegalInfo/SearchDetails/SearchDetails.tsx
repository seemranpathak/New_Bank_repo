import { useState,useEffect } from "react"
import Searches, {SearchRow} from "./Searches";
import SearchInfo, { SearchInfoState } from "./SearchInfo";
import DocumentInfo, { DocumentInfoState } from "./DocumentInfo";
import PropertyInfo, { PropertyInfoState } from "./PropertyInfo";


interface SearchDetailsProps {
  data : SearchDetailsState | null,
  setData: (row : SearchDetailsState) => void;
}

export interface SearchDetailsState {
  searches: SearchRow[];
  searchInfo: SearchInfoState;
  propertyInfo: PropertyInfoState | null;
  documentInfo: DocumentInfoState | null;
}

export default function SearchDetails({data, setData} : SearchDetailsProps) {
  const Empty_SearchInfo : SearchInfoState = {
    search_for: "",

    search_period_from: "",
    search_period_to: "",

    search_SRO_from: "",
    search_SRO_to: "",
    search_SRO_others: "",

    fee_paid: "",
    fee_amount: 0,

    searched_by_name: "",
    searched_by_date: "",
    receipt_no: "",
  }
  const EMPTY_DOCUMENT_INFO: DocumentInfoState = {
    share_certificates: {
      share_certificate_no: "",
      date_of_issue: "",
      from: "",
      to: "",
    },
    OC_details: {
      receipt_date: "",
    },
    share_certificate_issued: "",
    OC_received: "",
    confirming_party: "",
    missing_chain_documents: "",
    death_of_owner: "",
    specific_documents: "",
  };
  const [searches, setSearches] = useState<SearchRow[]>([]);
  const [searchInfo, setSearchInfo] = useState<SearchInfoState>(Empty_SearchInfo);
  const [propertyInfo, setPropertyInfo] = useState<PropertyInfoState | null>(null);
  const [documentInfo, setDocumentInfo] = useState<DocumentInfoState >(EMPTY_DOCUMENT_INFO);

  useEffect(() => {
  setData({
    searches,
    searchInfo,
    propertyInfo,
    documentInfo,
  });
}, [searches, searchInfo, propertyInfo, documentInfo]);
 if (!data) return null;

  return (
    <div className="w-full min-h-[100vh] text-[15px] text-gray-700">
      <Searches
        data={searches}
        setData={setSearches}
      />

      <div className="mt-10">

          <SearchInfo
            data={searchInfo}
            setData={setSearchInfo}
          />


          <div className="w-full mt-10 flex justify-between">
            <PropertyInfo
              data={propertyInfo}
              setData={setPropertyInfo}
            />

            <DocumentInfo
              data={documentInfo}
              setData={setDocumentInfo}
            />
          </div>

      </div>
    </div>
  );
}

import { useState } from "react"
import Searches, {SearchRow} from "./Searches";
import SearchInfo, { SearchInfoState } from "./SearchInfo";
import DocumentInfo, { DocumentInfoState } from "./DocumentInfo";
import PropertyInfo, { PropertyInfoState } from "./PropertyInfo";

// export interface SearchRow {
//   search_type: string;
//   plot_no: number | string;
//   village_name: string;
//   taluka: string;
//   district: string;
//   fees: number | string;
// }

interface FormState {
  searches: SearchRow[];
  searchInfo: SearchInfoState;
  propertyInfo: PropertyInfoState;
  documentInfo: DocumentInfoState;
}

export default function SearchDetails() {
  const [searches, setSearches] = useState<SearchRow[]>([]);
  const [searchInfo, setSearchInfo] = useState<SearchInfoState[]>([]);
  const [propertyInfo, setPropertyInfo] = useState<PropertyInfoState[]>([]);
  const [documentInfo, setDocumentInfo] = useState<DocumentInfoState[]>([]);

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

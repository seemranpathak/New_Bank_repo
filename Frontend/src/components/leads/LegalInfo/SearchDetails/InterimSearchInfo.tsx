import { Dispatch, SetStateAction } from "react";
import Searches, { SearchRow } from "./Searches";


export interface InterimSearchInfoState {
  search_for: string;

  search_period: number;
  search_period_from: string;
  search_period_to: string;

  search_SRO: string;
  search_SRO_from: string;
  search_SRO_to: string;
  search_SRO_others: string;

  fee_paid: string;
  fee_amount: number | "";

  searched_by_name: string;
  searched_by_date: string;
  receipt_no: string;
  searches: SearchRow[];
}

interface TitleClearDetails {
  advocate_firm_name: string;
  date_of_LSR: string;
}

export interface InterimDocumentInfoState {
  is_title_clear: string;
  title_clear_details?: TitleClearDetails;
  municipal_jurisdiction: string;
}

interface InterimSearchInfoProps {
  searchData: InterimSearchInfoState;
  setSearchData: Dispatch<SetStateAction<InterimSearchInfoState>>;
  documentData: InterimDocumentInfoState;
  setDocumentData: Dispatch<SetStateAction<InterimDocumentInfoState>>;
}

export default function InterimSearchInfo({
  searchData,
  setSearchData,
  documentData,
  setDocumentData,
}: InterimSearchInfoProps) {
  


  const updateSearchData = (
    field: keyof InterimSearchInfoState,
    value: string
  ) => {
    setSearchData(prev => {
      if (field === "fee_amount") {
        return {
          ...prev,
          fee_amount: value === "" ? "" : Number(value),
        };
      }

      return {
        ...prev,
        [field]: value,
      };
    });
  };
  

const updateDocumentInfo = (
  field: keyof InterimDocumentInfoState,
  value: any
) => {

  setDocumentData({
    ...documentData,
    [field]: value,
  });
};  

  return (
    <div className="w-full ">
      <Searches
        data={searchData.searches}
        setData={(rows) =>
          setSearchData(prev => ({
            ...prev,
            searches: rows,
          }))
        }
      />

      <div className="w-full flex border items-center mt-10">
        <div className="w-1/2 p-4"><label>Search for:</label></div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-2 border"
            value={searchData?.search_for}
            onChange={(e) => updateSearchData("search_for", e.target.value)}
          >
            <option value="">---</option>
            <option value="Land">Land</option>
            <option value="Land & Structure">Land & Structure</option>
            <option value="Shop">Shop</option>
            <option value="Commercial Office">Commercial Office</option>
            <option value="Industrial Gala">Industrial Gala</option>
            <option value="Flat">Flat</option>
            <option value="Residential Flat">Residential Flat</option>
            <option value="Mhada/Cidco Alloted Flat">Mhada/Cidco Alloted Flat</option>
            <option value="Duplex">Duplex</option>
            <option value="Pent House">Pent House</option>
            <option value="Bungalow">Bungalow</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Search period */}
      <div className="w-full flex border-x border-b">
        <div className="w-1/2 p-4"><label>Search period:</label></div>
        <div className="w-1/2 p-2 space-y-3 border-l">
          <div className="space-y-2">
            <div>
              <select value={searchData.search_period} onChange={(e) => updateSearchData("search_period", e.target.value)} name="search_period" id="search_period" className="w-full mb-1 p-2 border ">
                <option value="">---</option>
                {Array.from({ length: 30 }, (_, i) => (
                  <option  key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>From:</label>
              <input
                className="w-full border p-2"
                value={searchData?.search_period_from}
                onChange={(e) => updateSearchData("search_period_from", e.target.value)}
              />
            </div>

            <div>
              <label>To:</label>
              <input
                className="w-full border p-2"
                value={searchData?.search_period_to}
                onChange={(e) => updateSearchData("search_period_to", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SRO */}
      <div className="w-full flex border-x border-b">
        <div className="w-1/2 p-4"><label>Search to be carried out in SRO:</label></div>
        <div className="w-1/2 p-2 space-y-3 border-l">
          <div className="space-y-2">
            <div>
              <select value={searchData.search_SRO} onChange={(e) => updateSearchData("search_SRO", e.target.value)} name="search_sro" id="search_sro" className="w-full mb-1 p-2 border ">
                <option value="">---</option>
                <option value="Mumbai" selected>Mumbai</option>
                <option value="Andheri">Andheri</option>
                <option value="Borivali">Borivali</option>
                <option value="Kurla">Kurla</option>
                <option value="Vasai">Vasai</option>
                <option value="Palghar">Palghar</option>
                <option value="Thane">Thane</option>
                <option value="Kalyan">Kalyan</option>
                <option value="Ulhasnagar">Ulhasnagar</option>
                <option value="Bhivandi">Bhivandi</option>
                <option value="Vada">Vada</option>
                <option value="Panvel">Panvel</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label>From:</label>
              <input
                className="w-full border p-1"
                value={searchData?.search_SRO_from}
                onChange={(e) => updateSearchData("search_SRO_from", e.target.value)}
              />
            </div>

            <div>
              <label>To:</label>
              <input
                className="w-full border p-1"
                value={searchData?.search_SRO_to}
                onChange={(e) => updateSearchData("search_SRO_to", e.target.value)}
              />
            </div>

            <div>
              <label>If other specify:</label>
              <input
                className="w-full border p-1"
                value={searchData?.search_SRO_others}
                onChange={(e) => updateSearchData("search_SRO_others", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Fee */}
      <div className="w-full flex border-b border-x">
        <div className="w-1/2 p-4"><label>Search Fee Paid:</label></div>
        <div className="w-1/2 p-2 border-l space-y-3">
          <select
            className="w-full p-1 border"
            value={searchData?.fee_paid}
            onChange={(e) => updateSearchData("fee_paid", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>

          <div>
            <input
              className="w-full border p-1"
              type="text"
              placeholder="Enter amount"
              value={searchData?.fee_amount}
              onChange={(e) => updateSearchData("fee_amount", e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Searched By */}
      <div className="w-full flex border-x border-b">
        <div className="w-1/2 p-4"><label>Searched By:</label></div>

        <div className="w-1/2 p-2 space-y-3 border-l">
          <div className="space-y-2">
            <div>
              <label>Name:</label>
              <input
                className="w-full border p-1"
                value={searchData?.searched_by_name}
                onChange={(e) => updateSearchData("searched_by_name", e.target.value)}
              />
            </div>

            <div>
              <label>Date:</label>
              <input
                className="w-full border p-1"
                value={searchData?.searched_by_date}
                onChange={(e) => updateSearchData("searched_by_date", e.target.value)}
              />
            </div>

            <div>
              <label>Receipt#:</label>
              <input
                className="w-full border p-1"
                value={searchData?.receipt_no}
                onChange={(e) =>
                  updateSearchData("receipt_no", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Is Title Clear */}

      <div className="flex border mt-10">
        <div className="w-1/2 p-4">Is Title Clear?</div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-1 border"
            value={documentData?.is_title_clear}
            onChange={(e) => {
              const v = e.target.value;

              setDocumentData((prev) => ({
                ...prev,
                is_title_clear: v,
                title_clear_details:
                  v === "yes"
                    ? { advocate_firm_name: "", date_of_LSR: "" }
                    : undefined,
              }));
            }}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>


      {/* Title Clear Details */}
      {documentData?.is_title_clear === "yes" &&
        documentData.title_clear_details && (
          <>
            <div className="flex  border-x">
              <div className="w-1/2 p-4">Advocate Firm:</div>
              <div className="w-1/2 p-2 border-l">
                <input
                  className="w-full border p-1"
                  value={documentData.title_clear_details.advocate_firm_name}
                  onChange={(e) =>
                    updateDocumentInfo("title_clear_details", {
                      ...documentData.title_clear_details,
                      advocate_firm_name: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="flex border-y border-x">
              <div className="w-1/2 p-4">Date of LSR:</div>
              <div className="w-1/2 p-2 border-l">
                <input
                  className="w-full border p-1"
                  value={documentData.title_clear_details.date_of_LSR}
                  onChange={(e) =>
                    updateDocumentInfo("title_clear_details", {
                      ...documentData.title_clear_details,
                      date_of_LSR: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </>
        )}
        <div className="w-full flex border-b border-x">
        <div className="w-1/2 p-4">Property Located in Municipal Jurisdiction:</div>
        <div className="w-1/2 p-2 border-l">
          <input
            className="border p-1 w-full"
            type="text"
            value={documentData.municipal_jurisdiction}
            onChange={(e) => updateDocumentInfo("municipal_jurisdiction", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

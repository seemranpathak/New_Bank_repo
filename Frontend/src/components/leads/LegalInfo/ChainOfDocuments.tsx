import { useState } from "react"

type ChainOfDocumentsFeilds = 
| "document_date"
| "seen"
| "original_copy"
| "registered"
| "document_type"
| "seller_or_executor_name"
| "purchaser_or_executor_name"
| "registration_date"
| "SRO_office"
| "SRO_no"
| "receipt_no"

export interface ChainOfDocumentsState{
 document_date : string;
 seen : string;
 original_copy : string;
 registered : string;
 document_type : string;
 seller_or_executor_name : string;
 purchaser_or_executor_name : string;
 registration_date : string;
 SRO_office : string;
 SRO_no : string;
 receipt_no : string;
}

interface ChainOfDocumentsProps{
  data : ChainOfDocumentsState[],
  setData : (rows: ChainOfDocumentsState[])=>void;
}

export default function ChainOfDocuments({data, setData}: ChainOfDocumentsProps) {
  const [rows, setRows] = useState<any[]>([]);

  const addRow = () => {
    setData([...data, {
      document_date: "",
      seen: "",
      original_copy: "",
      registered: "",
      document_type: "",
      seller_or_executor_name: "",
      purchaser_or_executor_name: "",
      registration_date: "",
      SRO_office: "",
      SRO_no: "",
      receipt_no: "",
    }]);
  };
  const updateRow = (index: number, field: ChainOfDocumentsFeilds, value: string) => {
  const updated = [...data];
  updated[index] = {
    ...updated[index],
    [field] : value
  };
  setData(updated);
  };

  const deleteRow = (index: number) => {
    setData(data.filter((_, i) => i !== index));
  };

  return (
    <div className="text-[15px] text-gray-700 overflow-x-hidden">
      <div className="max-w-[100%] border-x border-b">
        <div className="border-b h-[15%] flex items-center ">
          <button
            onClick={addRow}
            className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
          >
            + Add Row
          </button>
        </div>

        <p className="m-2 h-[10%]">Searches: </p>

        {/* SINGLE SCROLLBAR WRAPPER */}
        <div className="m-2 w-full overflow-x-auto">
          <table className="border min-w-max table-fixed">
            <thead className="border-b">
              <tr>
                <th className="py-2 border-r px-2">#</th>
                <th className="py-2 border-r">Document Date</th>
                <th className="py-2 border-r">Seen</th>
                <th className="py-2 border-r">Original Copy</th>
                <th className="py-2 border-r">Registered</th>
                <th className="py-2 border-r">Type of Document</th>
                <th className="py-2 border-r w-[10%]">Seller / Executor Name</th>
                <th className="py-2 border-r w-[10%]">Purchaser / Executor Name</th>
                <th className="py-2 border-r w-[10%]">Date of Registration</th>
                <th className="py-2 border-r w-[10%]">SRO Office</th>
                <th className="py-2 border-r w-[10%]">SRO #</th>
                <th className="py-2 border-r w-[10%]">Receipt No.</th>
                <th className=""> X</th>
              </tr>
            </thead>

            <tbody>
              {data.map((rows, index) => (
                <tr key={index} className="border-b">
                  <td className="text-center py-2 border-r">{index + 1}.</td>

                  <td className="text-center border-r p-2">
                    <input 
                     type="text"
                     className="border p-1"
                     value={rows.document_date}
                     onChange={e => updateRow(index, "document_date", e.target.value)}
                     />
                  </td>

                  <td className="text-center py-2 border-r p-2">
                    <select
                     value={rows.seen}
                     onChange={e => updateRow(index,"seen", e.target.value)}
                     className="border py-1">
                      <option value="">---</option>
                      <option value="Original">Original</option>
                      <option value="Xerox Copy">Xerox Copy</option>
                      <option value="Certified Copy">Certified Copy</option>
                    </select>
                  </td>

                  <td className="text-center py-2 border-r p-2">
                    <select
                     value={rows.original_copy}
                     onChange={e =>updateRow(index,"original_copy", e.target.value)}
                     className="border py-1">
                      <option value="">---</option>
                      <option value="Original">Original</option>
                      <option value="Copy">Copy</option>
                      <option value="Missing">Missing</option>
                    </select>
                  </td>

                  <td className="text-center py-2 border-r p-2">
                    <select
                     value={rows.registered}
                     onChange={e =>updateRow(index,"registered", e.target.value)}
                     className="border py-1">
                      <option value="">---</option>
                      <option value="Registered">Registered</option>
                      <option value="Unregistered">Unregistered</option>
                      <option value="Notarized">Notarized</option>
                    </select>
                  </td>

                  <td className="text-center py-2 border-r p-2">
                    <select
                     value={rows.document_type}
                     onChange={e =>updateRow(index,"document_type", e.target.value)}
                     className="border py-1">
                        <option value="---">---</option>
                        <option value="Agreement">Agreement</option>
                        <option value="Sale Agreement">Sale Agreement</option>
                        <option value="Agreement for sale">Agreement for sale</option>
                        <option value="Agreement to sale">Agreement to sale</option>
                        <option value="Conveyance Deed">Conveyance Deed</option>
                        <option value="Agreement">Agreement</option>
                        <option value="Power of Attorney">Power of Attorney</option>
                        <option value="Lease Deed">Lease Deed</option>
                        <option value="Gift Deed">Gift Deed</option>
                        <option value="Rectification Deed">Rectification Deed</option>
                        <option value="Mortgage Deed">Mortgage Deed</option>
                        <option value="Release Deed">Release Deed</option>
                        <option value="Cancelation Deed">Cancelation Deed</option>
                        <option value="Deed of Confirmation">Deed of Confirmation</option>
                        <option value="Indemnity Bond">Indemnity Bond</option>
                        <option value="Affidavit">Affidavit</option>
                        <option value="Declaration">Declaration</option>
                        <option value="MOU">MOU</option>
                        <option value="Allotment Letter">Allotment Letter</option>
                        <option value="Will">Will</option>
                        <option value="Probate">Probate</option>
                        <option value="Undertaking Cum Bond">Undertaking Cum Bond</option>
                        <option value="Other">Other</option>
                    </select>
                  </td>

                  <td className="text-center border-r p-2">
                    <input
                     type="text"
                     className="border p-1"
                     value={rows.seller_or_executor_name}
                     onChange={e =>updateRow(index,"seller_or_executor_name", e.target.value)}
                     />
                  </td>

                  <td className="text-center border-r p-2">
                    <input
                     value={rows.purchaser_or_executor_name}
                     onChange={e =>updateRow(index,"purchaser_or_executor_name", e.target.value)}
                     type="text"
                     className="border p-1"
                     />
                  </td>

                  <td className="text-center border-r p-2">
                    <input
                     type="text"
                     className="border p-1"
                     value={rows.registration_date}
                     onChange={e =>updateRow(index,"registration_date", e.target.value)}
                     />
                  </td>

                  <td className="text-center py-2 border-r p-2">
                    <select
                     value={rows.SRO_office}
                     onChange={e =>updateRow(index,"SRO_office", e.target.value)}
                     className="border py-1 w-full"
                     >
                      <option value="---">---</option>
                      <option value="Mumbai">Mumbai</option>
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
                  </td>

                  <td className="text-center py-2 border-r p-2">
                    <select
                     value={rows.SRO_no}
                     onChange={e =>updateRow(index,"SRO_no", e.target.value)}
                     className="border py-1 w-full"
                    >
                      <option value="---">---</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="7">7</option>
                      <option value="8">8</option>
                      <option value="9">9</option>
                      <option value="10">10</option>
                      <option value="11">11</option>
                      <option value="12">12</option>
                      <option value="13">13</option>
                      <option value="14">14</option>
                      <option value="15">15</option>
                    </select>
                  </td>

                  <td className="text-center border-r p-2">
                    <input
                     value={rows.receipt_no}
                     onChange={e =>updateRow(index,"receipt_no", e.target.value)}
                     type="text" className="border p-1" />
                  </td>

                  <td className="text-center px-5">
                    <button
                      onClick={() => deleteRow(index)}
                      className="bg-red-500 hover:bg-red-600 text-white rounded-[100%] px-2"
                    >
                      x
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
      <div className="flex justify-center w-full mt-10">
        <button className="text-white bg-green-500 hover:bg-green-600 px-5 py-2 rounded" >
          Save
        </button>
      </div>
    </div>
  );
}

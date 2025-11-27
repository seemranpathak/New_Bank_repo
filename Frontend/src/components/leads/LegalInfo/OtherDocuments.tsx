import { useState } from "react";

export default function OtherDocuments() {
  const [rows, setRows] = useState<any[]>([]);

  const addRow = () => {
    setRows([...rows, {}]);
  };

  const deleteRow = (index: number) => {
    setRows(rows.filter((_, i) => i !== index));
  };


  return (
    <div className="text-[15px] text-gray-700 max-w-[100%] w-full">
      <div className="max-w-[100%] border-x border-b">
        <div className="border-b h-[15%] flex items-center">
          <button
            onClick={addRow}
            className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
          >
            + Add Row
          </button>
        </div>

        <p className="m-2 h-[10%]">Searches: </p>

        {/* PSEUDO TABLE */}
        <div className="m-2  border">
          {/* HEADER */}
          <div className="flex border-b bg-gray-100 text-center font-medium">
            <div className="border-r py-2 w-[5%]">#</div>
            <div className="border-r py-2 w-[10%]">Document Date</div>
            <div className="border-r py-2 w-[10%]">Seen</div>
            <div className="border-r py-2 w-[10%]">Original Copy</div>
            <div className="border-r py-2 w-[15%]">Type of Document</div>
            <div className="border-r py-2 w-[15%]">Reference No.</div>
            <div className="border-r py-2 w-[15%]">Authority Type</div>
            <div className="border-r py-2 w-[15%]">Authority Name</div>
            <div className="py-2 w-[5%]">X</div>
          </div>

          {/* BODY */}
          {rows.map((_, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border-r py-2 w-[5%]">{index + 1}.</div>

              <div className="border-r p-2 w-[10%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[10%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Original">Original</option>
                  <option value="Xerox Copy">Xerox Copy</option>
                  <option value="Certified Copy">Certified Copy</option>
                </select>
              </div>

              <div className="border-r p-2 w-[10%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Original">Original</option>
                  <option value="Copy">Copy</option>
                  <option value="Certified Copy">Certified Copy</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="---">---</option>
                  <option value="Agreement">Agreement</option>
                  <option value="Sale Agreement">Sale Agreement</option>
                  <option value="Agreement for sale">Agreement for sale</option>
                  <option value="Agreement to sale">Agreement to sale</option>
                  <option value="Conveyance Deed">Conveyance Deed</option>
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
              </div>

              <div className="border-r p-2 w-[15%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="---">---</option>
                  <option value="CIDCO Authorities">CIDCO Authorities</option>
                  <option value="Collector">Collector</option>
                  <option value="Developer">Developer</option>
                  <option value="Local Authorities">Local Authorities</option>
                  <option value="Mahada Authorities">Mahada Authorities</option>
                  <option value="Name of Advocate Firm">Name of Advocate Firm</option>
                  <option value="Other">Other</option>
                  <option value="RERA Authorities">RERA Authorities</option>
                  <option value="SRA Authorities">SRA Authorities</option>
                  <option value="SRO">SRO</option>
                  <option value="Society">Society</option>
                  <option value="Tahsildar">Tahsildar</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="p-2 w-[5%] flex justify-center">
                <button
                  onClick={() => deleteRow(index)}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-2"
                >
                  x
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>



      <div className="w-full border p-3 mt-10">
        <h6 className="font-bold mb-3 ">Common Documents: </h6>
        <div className="  border ">
          {/* HEADER */}
          <div className="flex border-b bg-gray-100 text-center font-medium">
            <div className="border-r py-2 w-[5%]">#</div>
            <div className="border-r py-2 w-[10%]">Document Date</div>
            <div className="border-r py-2 w-[15%]">Seen</div>
            <div className="border-r py-2 w-[10%]">Original Copy</div>
            <div className="border-r py-2 w-[15%]">Type of Document</div>
            <div className="border-r py-2 w-[15%]">Reference No.</div>
            <div className="border-r py-2 w-[15%]">Authority Type</div>
            <div className="border-r py-2 w-[15%]">Authority Name</div>
          </div>

          {/* BODY */}
            <div  className="flex border-b text-center items-center">
              
              <div className="border-r p-2 w-[5%]">
                <b>1.</b>
              </div>
              <div className="border-r p-2 w-[10%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Original">Original</option>
                  <option value="Xerox Copy">Xerox Copy</option>
                  <option value="Certified Copy">Certified Copy</option>
                </select>
              </div>

              <div className="border-r p-2 w-[10%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Original">Original</option>
                  <option value="Copy">Copy</option>
                  <option value="Certified Copy">Certified Copy</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="---">---</option>
                  <option value="Electricity Bill and Receipt">Electricity Bill and Receipt</option>
                  <option value="Maintenance Bill and Receipt">Maintenance Bill and Receipt</option>
                  <option value="Municipal Tax Bill and Receipt">Municipal Tax Bill and Receipt</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="---">---</option>
                  <option value="CIDCO Authorities">CIDCO Authorities</option>
                  <option value="Developer">Developer</option>
                  <option value="Electricity Dept.">Electricity Dept.</option>
                  <option value="Local Authorities">Local Authorities</option>
                  <option value="Mahada Authorities">Mahada Authorities</option>
                  <option value="SRA Authorities">SRA Authorities</option>
                  <option value="Society">Society</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <input type="text" className="border p-1 w-full" />
              </div>
            </div>
            <div  className="flex border-b text-center items-center">
              <div className="border-r p-2 w-[5%]">
                <b>2.</b>
              </div>
              <div className="border-r p-2 w-[10%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Original">Original</option>
                  <option value="Xerox Copy">Xerox Copy</option>
                  <option value="Certified Copy">Certified Copy</option>
                </select>
              </div>

              <div className="border-r p-2 w-[10%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Original">Original</option>
                  <option value="Copy">Copy</option>
                  <option value="Certified Copy">Certfied Copy</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="---">---</option>
                  <option value="Electricity Bill and Receipt">Electricity Bill and Receipt</option>
                  <option value="Maintenance Bill and Receipt">Maintenance Bill and Receipt</option>
                  <option value="Municipal Tax Bill and Receipt">Municipal Tax Bill and Receipt</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="---">---</option>
                  <option value="CIDCO Authorities">CIDCO Authorities</option>
                  <option value="Developer">Developer</option>
                  <option value="Electricity Dept.">Electricity Dept.</option>
                  <option value="Local Authorities">Local Authorities</option>
                  <option value="Mahada Authorities">Mahada Authorities</option>
                  <option value="SRA Authorities">SRA Authorities</option>
                  <option value="Society">Society</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <input type="text" className="border p-1 w-full" />
              </div>
            </div>
            <div  className="flex border-b text-center items-center">
              <div className="border-r p-2 w-[5%]">
                <b>3.</b>
              </div>
              <div className="border-r p-2 w-[10%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Original">Original</option>
                  <option value="Xerox Copy">Xerox Copy</option>
                  <option value="Certified Copy">Certified Copy</option>
                </select>
              </div>

              <div className="border-r p-2 w-[10%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Original">Original</option>
                  <option value="Copy">Copy</option>
                  <option value="Certified Copy">Certified Copy</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="---">---</option>
                  <option value="Electricity Bill and Receipt">Electricity Bill and Receipt</option>
                  <option value="Maintenance Bill and Receipt">Maintenance Bill and Receipt</option>
                  <option value="Municipal Tax Bill and Receipt">Municipal Tax Bill and Receipt</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[15%]">
                <select className="border py-1 w-full">
                  <option value="---">---</option>
                  <option value="CIDCO Authorities">CIDCO Authorities</option>
                  <option value="Developer">Developer</option>
                  <option value="Electricity Dept.">Electricity Dept.</option>
                  <option value="Local Authorities">Local Authorities</option>
                  <option value="Mahada Authorities">Mahada Authorities</option>
                  <option value="SRA Authorities">SRA Authorities</option>
                  <option value="Society">Society</option>
                </select>
              </div>

              <div className="border-r p-2 w-[15%]">
                <input type="text" className="border p-1 w-full" />
              </div>
            </div>
        </div>
      </div>
      <div className="flex justify-center w-full mt-10">
        <button className="text-white bg-green-500 hover:bg-green-600 px-5 py-2 rounded">
          Save
        </button>
      </div>
    </div>
  );
}

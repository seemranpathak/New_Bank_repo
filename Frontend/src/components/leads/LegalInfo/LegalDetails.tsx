  import { useState, useEffect } from "react";
  import { supabase } from "../../../supabase";
  import { useLeadContext } from "../../../context/LeadContext";

  interface Banks {
    userid: number;
    companyname: string;
    companybranch: string;
    usertype: string;
    auth_id: string;
    add1: string;
  }

  type LegalDetails138Fields = 
  | "defendant_name"
  | "defendant_address"

  interface LegalDetails138Props {
    data : LegalDetails138State[];
    setData : (rows : LegalDetails138State[]) => void;
  }

  export interface LegalDetails138State{
    defendant_name : string;
    defendant_address : string;
  }

  export default function LegalDetails({data, setData} : LegalDetails138Props) {
    const [banks, setBanks] = useState<Banks[]>([]);
    // const [rows, setRows] = useState<any[]>([]);
    const [showTable, setShowTable] = useState(false);
    const { lead } = useLeadContext();

    const addRow = () => {
      setData([...data, { defendant_name: "", defendant_address: "" }]);
    };
    const deleteRow = (index: number) => {
      setData(data.filter((_, i) => i !== index));
    };

    const fetchBanks = async () => {
      const { data, error } = await supabase
        .from("Users")
        .select("userid, companyname, companybranch, add1, usertype, auth_id")
        .eq("usertype", "Bank");

      if (data && !error) {
        setBanks(data);
      } else console.log(error);
    };

    useEffect(() => {
      fetchBanks();
    }, []);

    const updateRow = (index: number, field: LegalDetails138Fields, value: string) => {
      const updated = [...data];
      updated[index] = {
        ...updated[index],
        [field] : value
      };
      setData(updated);
    };

  return (
    <div className="min-h-screen w-full text-[15px]">
      {banks.map((b) => (
        <div key={b.userid}>
          <div className=" w-full">
            <div className="w-full border-x ">

              {/* BANK NAME */}
              <div className="border-b flex items-center">
                <span className="w-[30%] flex items-center px-5">
                  <label>Bank Name</label>
                </span>
                <span className="flex items-center px-5 border-l py-4">
                  <p>{b.companyname}</p>
                </span>
              </div>

              {/* BRANCH */}
              <div className="border-b flex items-center">
                <span className="w-[30%] flex items-center px-5">
                  <label>Branch Name</label>
                </span>
                <span className="flex items-center px-5 border-l p-4">
                  <p>{b.companybranch}</p>
                </span>
              </div>

              {/* ADDRESS */}
              <div className="border-b flex items-center">
                <span className="w-[30%] flex items-center px-5">
                  <label>Bank Address</label>
                </span>
                <span className="flex items-center px-5 py-4 border-l">
                  <p>{b.add1}</p>
                </span>
              </div>

              {lead?.typeofwork === "138 Matters" && (
                
                <div>
                  {/* No. OF DEFENDANTS */}
                  <div className="border-b flex items-center">
                    <span className="w-[30%] flex items-center px-5">
                      <label>No. of Defendants</label>
                    </span>
                    <span className="flex items-center px-5 border-l p-2">
                      <button
                        onClick={() => {
                          addRow();
                          setShowTable(true);
                        }}
                        className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700"
                      >
                        + Add Defendant
                      </button>
                    </span>
                  </div>

                  {/* TABLE */}
                  <div className="w-full flex min-h-[55px] items-center border-b">
                    <span className="w-[30%] flex items-center px-5">
                      <label>Details of Defendants</label>
                    </span>

                    <span className="flex items-start px-5 relative border-l">
                      {showTable && (
                        <div className="m-2 border">
                          {/* HEADER */}
                          <div className="flex border-b bg-gray-100 text-center font-medium w-full min-w-[600px]">
                            <div className="border-r py-2 w-[5%]">#</div>
                            <div className="border-r py-2 w-[30%]">
                              Name of Defendant
                            </div>
                            <div className="border-r py-2 w-[60%]">
                              Postal Address of Defendant
                            </div>
                            <div className="py-2 px-2 w-[5%]">X</div>
                          </div>

                          {data.map((row, index) => (
                            <div
                              key={index}
                              className="flex border-b text-center items-center"
                            >
                              <div className="border-r py-2 w-[5%]">
                                {index + 1}.
                              </div>

                              <div className="border-r p-2 w-[30%]">
                                <input
                                  type="text"
                                  className="border p-1 w-full"
                                  value = {row.defendant_name}
                                  onChange = {e => updateRow(index, "defendant_name", e.target.value)}
                                />
                              </div>
                              <div className="border-r p-2 w-[60%]">
                                <input
                                  type="text"
                                  className="border p-1 w-full"
                                  value = {row.defendant_address}
                                  onChange = {e => updateRow(index, "defendant_address", e.target.value)}
                                />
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
                      )}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {lead?.typeofwork === "Vetting Report" && (
            <div className=" w-full">
              <div className="w-full border-x border-b">
                {/* No. OF APPLICANTS */}
                <div className="border-b flex items-center">
                  <span className="w-[30%] flex items-center px-5">
                    <label>No. of Applicants</label>
                  </span>
                  <span className="flex items-center px-5 border-l p-2">
                    <button
                      onClick={() => {
                        addRow();
                        setShowTable(true);
                      }}
                      className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700"
                    >
                      + Add Applicant
                    </button>
                  </span>
                </div>

                {/* TABLE */}
                <div className="w-full flex min-h-[55px] items-center">
                  <span className="w-[30%] flex  px-5 ">
                    <label>Details of Applicants</label>
                  </span>

                  <span className="flex items-start px-5 relative border-l">
                    {showTable && (
                      <div className="m-2 border">
                        {/* HEADER */}
                        <div className="flex border-b bg-gray-100 text-center font-medium w-full min-w-[600px]">
                          <div className="border-r py-2 w-[5%]">#</div>
                          <div className="border-r py-2 w-[90%]">
                            Name of Applicant
                          </div>
                          <div className="py-2 px-2 w-[5%]">X</div>
                        </div>

                        {data.map((_, index) => (
                          <div
                            key={index}
                            className="flex border-b text-center items-center"
                          >
                            <div className="border-r py-2 w-[5%]">
                              {index + 1}.
                            </div>

                            <div className="border-r p-2 w-[90%]">
                              <input
                                type="text"
                                className="border p-1 w-full"
                              />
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
                    )}
                  </span>
                </div>
              </div>

              {/* VETTING SECTION */}
              <div className="w-full">
                {lead?.typeofwork === "Vetting Report" && (
                  <div className="w-full border-x border-b min-h-[150px]">
                    <div className="border-b min-h-[55px] flex items-center">
                      <div className="border-r w-[30%] flex items-center px-5">
                        <p>Nature of Facility</p>
                      </div>
                      <div className="w-[70%]">
                        <p>{lead.loantype}</p>
                      </div>
                    </div>

                    <div className="border-b min-h-[55px] flex items-center">
                      <div className="border-r w-[30%] flex items-center px-5">
                        <p>Amount of Facility</p>
                      </div>
                      <div className="w-[70%]">
                        <p>{lead.loantype}</p>
                      </div>
                    </div>

                    <div className="w-full flex items-center justify-center min-h-[55px]">
                      <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded">
                        Save
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ))}

      {lead?.leadtype === "138 Matters" && (
        <div className="flex mt-10 justify-center">
          <button className="bg-green-500 hover:bg-green-600 text-white border px-3 py-1 rounded">
            Save
          </button>
        </div>
      )}
    </div>
  );
}

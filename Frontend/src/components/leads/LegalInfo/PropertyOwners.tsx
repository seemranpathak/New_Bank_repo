import { useState, useEffect } from "react";
import { supabase } from "../../../supabase";

interface Banks{
  userid: number;
  companyname: string;
  companybranch: string;
  usertype: string;
  auth_id: string;
  add1: string;
}

export default function PropertyOwners() {
  const [banks, setBanks] = useState<Banks[]>([]);
  const [rows, setRows] = useState<any[]>([]);
  const [showTable, setShowTable] = useState(false);

  const addRow = () => {
    setRows([...rows, {}]);
  };

  const deleteRow = (index: number) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  const fetchBanks = async () =>{
    const { data, error} = await supabase
    .from("Users")
    .select("userid, companyname, companybranch, add1, usertype, auth_id")
    .eq("usertype", "Bank");

  if (data && !error){
    setBanks(data);
  } else console.log(error);
  }

  useEffect(()=>{
    fetchBanks();
  },[banks]);

  return (
    <div className="min-h-[100vh] w-[100%] text-[15px] ">
      {banks.map((b) => (
        <div className="w-full  min-h-[35%] border-x border-b">
          
          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center p-5">
              <label htmlFor="bank-name">Bank Name</label>
            </span>
            <span className="flex items-center px-5">
              <p>{b.companyname}</p>
            </span>
          </div>

          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center p-5">
              <label htmlFor="branch-name">Branch Name</label>
            </span>
            <span className="flex items-center px-5">
              <p>{b.companybranch}</p>
            </span>
          </div>

          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center p-5">
              <label htmlFor="bank-add">Bank Address</label>
            </span>
            <span className="flex items-center px-5">
              <p>{b.add1}</p>
            </span>
          </div>

          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center p-5">
              <label htmlFor="owner-count">No. of Owners</label>
            </span>
            <span className="flex items-center px-5">
              <button
                onClick={() => {
                  addRow();
                  setShowTable(true);
                }}
                className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700"
              >
                + Add New Owner
              </button>
            </span>
          </div>

          <div className="min-h-[20%] w-full flex">
            <span className="w-[30%]  h-full flex items-center p-5">
              <label htmlFor="join-owners">Name of All Join Owners</label>
            </span>

            <span className="flex items-start p-5 relative h-auto border-l">
              {showTable && (
                <div className="m-2 border">
                  {/* HEADER */}
                  <div className="flex border-b bg-gray-100 text-center font-medium w-full min-w-[500px]">
                    <div className="border-r py-2 w-[5%]">#</div>
                    <div className="border-r py-2 w-[90%]">Name</div>
                    <div className="py-2 w-[5%]">X</div>
                  </div>

                  {/* BODY */}
                  {rows.map((_, index) => (
                    <div key={index} className="flex border-b text-center items-center">
                      <div className="border-r py-2 w-[5%]">{index + 1}.</div>

                      <div className="border-r p-2 w-[90%]">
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
              )}
            </span>
          </div>

        </div>
      ))}

          <div className="w-full h-[45%] flex mt-10 justify-between items-center">
            <div className="border w-[49%] h-full ">

              <div className="flex w-full h-[40%] text-[15px] border-b">
                <div className="w-[35%] border-r flex items-center">
                  <label className=" mx-2" htmlFor="postal-add">Current Postal Address of Owners</label>
                </div>
                <div className="w-[65%] h-[98%] p-2">
                  <textarea className="w-full h-full border" name="postal-add" id="postal-add"></textarea>
                </div>
              </div>

              <div className="w-full h-[20%] border-b  text-[15px]">
                <div className="w-[35%] h-[100%] border-r flex items-center">
                  <label className="mx-2" htmlFor="owner-status">Status of Owner</label>
                </div>
                <div></div>
              </div>

              <div className="flex w-full h-[40%] text-[15px] ">
                <div className="w-[35%] border-r flex items-center">
                  <label className=" mx-2" htmlFor="postal-add">Property Address as per Registeration Record</label>
                </div>
                <div className="w-[65%] h-[98%] p-2">
                <textarea className="w-full h-full border" name="postal-add" id="postal-add"></textarea>
                </div>
              </div>
            </div>
            <div className="border w-[49%] h-full ">

            <div className="w-full h-[15%] border-b  text-[15px]">
                <div className="w-full h-[100%]  flex items-center">
                  <label className="mx-2" htmlFor="owner-status">Boundaries of Property</label>
                </div>
              </div>

              <div className="flex w-full h-[42.5%] text-[15px] border-b">
                <div className="w-[50%] h-full border-r">
                <p className="text-[13px] h-[15%] ml-2">East</p>
                <div className="w-[100%] h-[80%]  p-2">
                  <textarea className="w-full h-full border" name="postal-add" id="postal-add"></textarea>
                </div>
                </div>
                <div className="w-[50%] h-full border-r">
                <p className="text-[13px] h-[15%] ml-2">West</p>
                <div className="w-[100%] h-[80%]  p-2">
                  <textarea className="w-full h-full border" name="postal-add" id="postal-add"></textarea>
                </div>
                </div>
              </div>

              <div className="flex w-full h-[42.5%] text-[15px] ">
                <div className="w-[50%] h-full border-r">
                <p className="text-[13px] h-[15%] ml-2">North</p>
                <div className="w-[100%] h-[80%]  p-2">
                  <textarea className="w-full h-full border" name="postal-add" id="postal-add"></textarea>
                </div>
                </div>
                <div className="w-[50%] h-full border-r">
                <p className="text-[13px] h-[15%] ml-2">South</p>
                <div className="w-[100%] h-[80%]  p-2">
                  <textarea className="w-full h-full border" name="postal-add" id="postal-add"></textarea>
                </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex mt-10 justify-center">
            <button className="bg-green-500 hover:bg-green-600 text-white  border px-3 py-1 rounded">Save</button>
          </div>

    </div>
  )
}


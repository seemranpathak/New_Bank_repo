import { useState, useEffect } from "react";
import { supabase } from "../../../supabase";
import { useLeadContext } from "../../../context/LeadContext";

interface Banks{
  userid: number;
  companyname: string;
  companybranch: string;
  usertype: string;
  auth_id: string;
  add1: string;
}

export default function LegalDetails() {
  const [banks, setBanks] = useState<Banks[]>([]);
  const { lead } = useLeadContext();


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
  <div className="h-[100vh] w-[100%] text-[15px] ">
    {banks.map((b)=>(
    <div className="h-[35%]">
      <div className="w-[100%] h-[100%] border-x border-b">
        <div className="border-b h-[20%] w-full flex">
          <span className="w-[30%] border-r h-full flex items-center ml-5">
            <label htmlFor="bank-name">Bank Name</label>
          </span>
          <span className="flex items-center ml-5">
            <p>{b.companyname}</p>
          </span>
        </div>
        <div className="border-b h-[20%] w-full flex">
          <span className="w-[30%] border-r h-full flex items-center ml-5">
            <label htmlFor="branch-name">Branch Name</label>
          </span>
          <span className=" flex items-center ml-5">
            <p>{b.companybranch}</p>
          </span>
        </div>
        <div className="border-b h-[20%] w-full flex">
          <span className="w-[30%] border-r h-full flex items-center ml-5">
            <label htmlFor="bank-add">Bank Address</label>
          </span>
          <span className=" flex items-center ml-5">
            <p>{b.add1}</p>
          </span>
        </div>
        <div className="border-b h-[20%] w-full flex">
          <span className="w-[30%] border-r h-full flex items-center ml-5">
            <label htmlFor="owner-count">No. of Defandants</label>
          </span>
          <span className=" flex items-center ml-5">
            <button className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700">
              + Add Defandant
            </button>
          </span>
        </div>
        <div className=" h-[20%] w-full flex">
          <span className="w-[30%] border-r h-full flex items-center ml-5">
            <label htmlFor="join-owners">Name of All Join Owners</label>
          </span>
          <span className=" flex items-center ml-5">
            <p></p>
          </span>
        </div>
      </div>
      <div className="h-[60%] w-full">
          {lead?.typeofwork === "Vetting Report" && (
            <div className="w-full h-full border-x border-b">
              <div className="border-b h-[33.3%] flex">
                <div className="border-r w-[31.8%] flex items-center px-5"><p>Nature of Facility</p></div>
                <div  className="w-[68.2%]"><p>{lead.loantype}</p></div>
              </div>
              <div className=" h-[33.3%] flex border-b">
                <div className="border-r w-[31.8%] flex items-center px-5"><p>Amount of Facility</p></div>
                <div className=" w-[68.2%]"><p>{lead.loantype}</p></div>
              </div>
              <div className="w-full h-[33.3%] flex items-center justify-center ">
                <button className="bg-green-500 hover:bg-green-600 text-white  border px-3 py-1 rounded">Save</button>
              </div>
            </div>
          )}
        </div>
      </div>
    ))}
    {lead?.leadtype === "138 Matters" && (
    <div className="flex mt-10 justify-center">
      <button className="bg-green-500 hover:bg-green-600 text-white  border px-3 py-1 rounded">Save</button>
    </div>
    )}

</div>
  )
}


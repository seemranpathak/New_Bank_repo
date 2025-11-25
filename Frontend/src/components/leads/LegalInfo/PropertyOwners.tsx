import { useState, useEffect } from "react";
import { supabase } from "../../../supabase";

interface Banks{
  userid: number;
  companyname: string;
  companybranch: string;
  usertype: string;
  auth_id: string;
}

export default function PropertyOwners() {
  const [banks, setBanks] = useState<Banks[]>([]);

  const fetchBanks = async () =>{
    const { data, error} = await supabase
    .from("Users")
    .select("userid, companyname, companybranch, usertype, auth_id")
    .eq("usertype", "Bank");

  if (data && !error){
    setBanks(data);
  } else console.log(error);
  }

  useEffect(()=>{
    fetchBanks();
  },[banks]);

  return (
    <div className=" h-full ml-5 flex justify-center ">
      {banks.map((b)=>(
        <div className="w-full h-[50%] border">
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
              <p></p>
            </span>
          </div>
          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center ml-5">
              <label htmlFor="owner-count">No. of Owners</label>
            </span>
            <span className=" flex items-center ml-5">
              <button className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700">
                + Add New Owner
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
      ))}

    </div>
  )
}


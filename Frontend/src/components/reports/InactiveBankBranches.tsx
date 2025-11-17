import { useState, useEffect } from 'react'
import { supabase } from '../../supabase';
import "react-datepicker/dist/react-datepicker.css";

interface Banks {
    userid: number;
    usertype: string;
    name: string;
}
export default function InactiveBankBranches() {

    const [banks, setBanks] = useState<Banks[]>([]);

    const fetchBanks = async () => {
        const {data, error} = await supabase
        .from("Users")
        .select("userid, usertype, name")
        .eq("usertype", "Bank");

        if (data && !error){
            setBanks(data)
        } else console.log(error);
    }

    useEffect(()=>{
        fetchBanks();
    },[])
  return (
    <div>
        <div className='flex flex-col'>
            <label className='text-xl text-indigo-600 font-semibold mb-2' htmlFor="banks">Select Bank:</label>
            <select className='w-[50%] p-2 border rounded' name="banks" id="banks">
                <option value="">Select Bank</option>
                <option value="">All Banks</option>
                {banks.map((bank)=>(
                    <option value={bank.name}>{bank.name}</option>
                ))}
            </select>
        </div>
    </div>
  )
}


import { useState, useEffect } from 'react'
import { supabase } from '../../supabase';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface Banks {
    userid: number;
    usertype: string;
    name: string;
}
export default function InactiveBankBranches() {

    const [banks, setBanks] = useState<Banks[]>([]);
    const [selectedMonth, setSelectedMonth] = useState<Date | null>(null);


    const renderShortMonth = (monthIndex: number) => {
    const short = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return short[monthIndex];
    };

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
        <div className="flex flex-col relative w-[30%] mt-5">
            <label
                className="text-xl text-indigo-600 font-semibold mb-2"
                htmlFor="selectMonth"
            >
                Select Month:
            </label>

            <DatePicker
            id="selectMonth"
            className="w-[100%] border p-2 rounded"
            selected={selectedMonth}
            onChange={(date) => setSelectedMonth(date)}
            dateFormat="MMMM yyyy"
            showMonthYearPicker
            showFullMonthYearPicker
            placeholderText="Select month"
            popperClassName="month-popper"
            renderMonthContent={(monthIndex) => renderShortMonth(monthIndex)}
            />
        </div>
    </div>
  )
}


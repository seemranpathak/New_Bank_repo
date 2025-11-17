import { useState, useEffect } from 'react'
import { supabase } from '../../supabase'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface Banks {
    userid: number;
    usertype: string;
    name: string;
}

export default function BillDetails() {
    const [banks, setBanks] = useState<Banks[]>([]);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const [showStartCal, setShowStartCal] = useState(false);
    const [showEndCal, setShowEndCal] = useState(false);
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
        <h6 className='text-indigo-600 text-2xl font-semibold mt-6 mb-2'>Select Date Range:</h6>

        <div className="flex justify-between w-[50%] items-center mb-6">
            {/* ---------------- START DATE ---------------- */}
            <span className="text-start w-[50%] p-1 flex flex-col relative">
            <label className='text-xl text-indigo-600 font-semibold mb-2' htmlFor="startDate">Start Date:</label>

            <input
                className="border p-2 rounded"
                id="startDate"
                type="text"
                value={startDate ? startDate.toISOString().split("T")[0] : ""}
                onClick={() => {
                setShowStartCal(true);
                setShowEndCal(false);
                }}
                readOnly
            />

            {showStartCal && (
                <div
                className="absolute top-[75px] z-50"
                onClick={(e) => e.stopPropagation()}
                >
                <DatePicker
                    selected={startDate}
                    onChange={(date) => {
                    setStartDate(date);
                    setShowStartCal(false);
                    setEndDate(null); // reset end date because old one might become invalid
                    }}
                    inline
                />
                </div>
            )}
            </span>

            {/* ---------------- END DATE ---------------- */}
            <span className="text-start w-[50%] p-1 flex flex-col relative">
            <label className='text-xl text-indigo-600 font-semibold mb-2' htmlFor="endDate">End Date:</label>

            <input
                className="border p-2 rounded"
                id="endDate"
                type="text"
                value={endDate ? endDate.toISOString().split("T")[0] : ""}
                onClick={() => {
                if (!startDate) return; // don't open unless start date is chosen
                setShowEndCal(true);
                setShowStartCal(false);
                }}
                readOnly
            />

            {showEndCal && (
                <div
                className="absolute top-[75px] z-50"
                onClick={(e) => e.stopPropagation()}
                >
                <DatePicker
                    selected={endDate}
                    onChange={(date) => {
                    setEndDate(date);
                    setShowEndCal(false);
                    }}
                    minDate={startDate || undefined}  // disables all dates before start date
                    inline
                />
                </div>
            )}
            </span>
        </div>

        <div className="flex flex-col relative w-[30%]">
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

        <div className='flex flex-col'>
            <label className='text-xl text-indigo-600 font-semibold mt-7' htmlFor="status">Bill Status:</label>
            <select className='w-[50%] p-2 mt-2 border rounded' name="status" id="status">
                <option value="All">All</option>
                <option value="Due">Due</option>
                <option value="Paid">Paid</option>
            </select>
        </div>
        <div className='flex flex-col'>
            <label className='text-xl text-indigo-600 font-semibold mt-7' htmlFor="sort">Sort By:</label>
            <select className='w-[50%] p-2 mt-2 border rounded' name="sort" id="sort">
                <option value="Date">Date</option>
                <option value="Bank name -> Zone -> Branch">Bank name → Zone → Branch</option>
                <option value="Bill Number">Bill Number</option>
            </select>
        </div>

    </div>
  )
}


import { useState, useEffect } from 'react'
import { supabase } from '../../supabase'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface Users {
    userid: number;
    usertype: string;
    name: string;
}
export default function TaskReport(){
    const [users, setUsers] = useState<Users[]>([]);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const [showStartCal, setShowStartCal] = useState(false);
    const [showEndCal, setShowEndCal] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState<Date | null>(null);

    const renderShortMonth = (monthIndex: number) => {
    const short = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return short[monthIndex];
    };


    const fetchUsers = async () => {
        const {data, error} = await supabase
        .from("Users")
        .select("userid, usertype, name")
        .in("usertype", ["Relationship-Manager","Field-Officer","HOD"]);

        if (data && !error){
            setUsers(data)
        } else console.log(error);
    }

    useEffect(()=>{
        fetchUsers();
    },[])
  return (
    <div>
        <div className='flex flex-col'>
            <label className='text-xl text-indigo-600 font-semibold mb-2' htmlFor="users">Select User:</label>
            <select className='w-[50%] p-2 border rounded' name="users" id="users">
                <option value="">Select User</option>
                <option value="">All Users</option>
                {users.map((user)=>(
                    <option value={user.name}>{user.name}</option>
                ))}
            </select>
        </div>

        <div className="flex justify-between w-[50%] items-center mb-6 mt-6">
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
    </div>
  )
}


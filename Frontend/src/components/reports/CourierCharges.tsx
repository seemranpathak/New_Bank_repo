import { useState } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


export default function TaskReport(){
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const [showStartCal, setShowStartCal] = useState(false);
    const [showEndCal, setShowEndCal] = useState(false);

  return (
    <div>
        <h6 className='text-indigo-600 text-2xl font-semibold'>Select Date Range:</h6>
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
    </div>
  )
}


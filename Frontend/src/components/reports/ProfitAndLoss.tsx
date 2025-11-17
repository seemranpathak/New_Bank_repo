import { useState } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function ProfitAndLoss() {
    const [selectedMonth, setSelectedMonth] = useState<Date | null>(null);
    const renderShortMonth = (monthIndex: number) => {
    const short = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return short[monthIndex];
    };
  return (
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
  )
}


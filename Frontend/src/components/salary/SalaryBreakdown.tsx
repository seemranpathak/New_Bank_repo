
export default function SalaryBreakdown() {
  return (
    <div className="w-[45%]  rounded-xl border bg-white shadow">
        <div className="w-full bg-indigo-600 rounded-t-xl p-3 h-[10%]">
            <h6 className="text-xl text-white font-semibold text-center">Salary Breakdown</h6>
        </div>
        <div className="h-[70%] bg-gray-50 w-[95%] mx-auto my-5 border flex">
            <div className="w-[70%]">
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 font-semibold text-gray-600">Base Salary</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 font-semibold text-gray-600">Days Attended</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 flex  flex-1 text-gray-600">
                    <h6 className="font-semibold ">Calculated Salary: </h6>
                    <span className="pl-1 text-md">(base salary) ÷ 26 x 13 </span>
                </div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 font-semibold text-gray-600">+ Conveyance</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 font-semibold text-gray-600">+ Bonus</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 font-semibold text-gray-600">- Advance</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 font-semibold text-gray-600">- Fine</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 font-semibold text-gray-600"> Total</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-2 font-semibold text-gray-600">Payment Mode</div>
                <div className="w-[100%] h-[10%] pl-4 pt-2 font-semibold text-gray-600">Paid in Cash</div>
            </div>
            <div className="w-[30%] border-l">
                <div className="w-[100%] h-[10%] border-b"></div>
                <div className="w-[100%] h-[10%] border-b"></div>
                <div className="w-[100%] h-[10%] border-b"></div>
                <div className="w-[100%] h-[10%] border-b"></div>
                <div className="w-[100%] h-[10%] border-b"></div>
                <div className="w-[100%] h-[10%] border-b"></div>
                <div className="w-[100%] h-[10%] border-b"></div>
                <div className="w-[100%] h-[10%] border-b"></div>
                <div className="w-[100%] h-[10%]"></div>
            </div>
        </div>
        <div className="w-full h-[10%] flex justify-end items-center space-x-2 px-3">
            <button className="p-2 bg-green-500 text-white hover:bg-green-600 border border-green-500 rounded">Generate Payslip</button>
            <button className="p-2 bg-indigo-500 text-white hover:bg-blue-600 border border-blue-500 rounded px-6">View Payslip</button>
        </div>
    </div>
  )
}


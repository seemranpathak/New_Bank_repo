import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "../../supabase";
import { useNavigate } from "react-router";

interface CalculatorProps {
  userId: number;
  baseSalary: number;
  fullDays: number;
  halfDays: number;
  selectedMonthYear: string;
  conveyance?: number;
  bonus?: number;
  advance?: number;
  fine?: number;
  paidInCash?: number;
}

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

function Calculator({
  userId,
  baseSalary,
  fullDays,
  halfDays,
  selectedMonthYear,
  conveyance = 0,
  bonus = 0,
  advance = 0,
  fine = 0,
  paidInCash = 0,
}: CalculatorProps) {
  const [conv, setConv] = useState(conveyance);
  const [bon, setBon] = useState(bonus);
  const [adv, setAdv] = useState(advance);
  const [fn, setFn] = useState(fine);
  const [cash, setCash] = useState(paidInCash);
  const [paymentMode, setPaymentMode] = useState<"NEFT" | "UPI">("NEFT");
  const [latestPayslipId, setLatestPayslipId] = useState<number | null>(null);

  const [calculatedTotalSalary, setCalculatedTotalSalary] = useState<number | null>(null);
  const [showBreakdow, setShowBreakdown] = useState(false);
  const navigate = useNavigate()

  useEffect(() => {
    setConv(conveyance);
    setBon(bonus);
    setAdv(advance);
    setFn(fine);
    setCash(paidInCash);
  }, [conveyance, bonus, advance, fine, paidInCash]);

  const handleCalculateSalary = () => {
    const daysAttended = fullDays + halfDays / 2;
    const calculatedSalary = (baseSalary / 26) * daysAttended;
    const total = Math.round(calculatedSalary + conv + bon - adv - fn);
    setCalculatedTotalSalary(total);
  };


const handleSavePayslip = useCallback(async () => {
  if (calculatedTotalSalary === null) {
    alert("Please calculate the salary before saving.");
    return;
  }

  try {
    // ✅ Parse month and year
    const [monthName, year] = selectedMonthYear.split(" ");
    const monthIndex = monthNames.indexOf(monthName);
    if (monthIndex === -1 || isNaN(Number(year))) {
      throw new Error("Invalid month/year format");
    }

    // ✅ Convert to IST
    const istDate = new Date(Date.UTC(Number(year), monthIndex, 1, 5, 30));
    const monthYearDate = istDate.toISOString().slice(0, 19).replace("T", " ");

    // ✅ Calculate salary
    const daysAttended = fullDays + halfDays / 2;
    const calculatedSalary = (baseSalary / 26) * daysAttended;

    // ✅ Check authentication
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error("Not authenticated");

    // ✅ Check if payslip already exists for user + month
    const { data: existingPayslip, error: fetchError } = await supabase
      .from("Payslip")
      .select("payslip_id")
      .eq("payslip_userid", userId)
      .eq("payslip_month_year", monthYearDate)
      .maybeSingle();

    if (fetchError) throw fetchError;

    let result;
    if (existingPayslip) {
      // 🔄 Update existing payslip
      const { data, error } = await supabase
        .from("Payslip")
        .update({
          payslip_base_salary: baseSalary,
          payslip_days_attended: daysAttended,
          payslip_calculated_salary: Math.round(calculatedSalary),
          payslip_conveyance: conv,
          payslip_bonus: bon,
          payslip_advance: adv,
          payslip_fine: fn,
          payslip_total_salary: calculatedTotalSalary,
          payslip_incash: cash,
          payslip_bymode: calculatedTotalSalary - cash,
          payslip_payment_mode: paymentMode,
        })
        .eq("payslip_id", existingPayslip.payslip_id)
        .select("payslip_id")
        .single();

      if (error) throw error;
      result = data;
      alert("Payslip updated successfully!");
    } else {
      // 🆕 Insert new payslip
      const { data, error } = await supabase
        .from("Payslip")
        .insert([
          {
            payslip_userid: userId,
            payslip_month_year: monthYearDate,
            payslip_base_salary: baseSalary,
            payslip_days_attended: daysAttended,
            payslip_calculated_salary: Math.round(calculatedSalary),
            payslip_conveyance: conv,
            payslip_bonus: bon,
            payslip_advance: adv,
            payslip_fine: fn,
            payslip_total_salary: calculatedTotalSalary,
            payslip_incash: cash,
            payslip_bymode: calculatedTotalSalary - cash,
            payslip_payment_mode: paymentMode,
          },
        ])
        .select("payslip_id")
        .single();

      if (error) throw error;
      result = data;
      alert("Payslip saved successfully!");
    }

    setLatestPayslipId(result.payslip_id);

  } catch (err: any) {
    console.error(err);
    alert("Failed to save/update payslip: " + err.message);
  }
}, [
  userId,
  selectedMonthYear,
  baseSalary,
  fullDays,
  halfDays,
  conv,
  bon,
  adv,
  fn,
  cash,
  paymentMode,
  calculatedTotalSalary,
]);



  const daysAttended = fullDays + halfDays / 2;
  const calculatedSalary = (baseSalary / 26) * daysAttended;

  return (
    <div className="p-3 border rounded-xl bg-gray-50 mt-6 shadow-sm w-[100%] flex justify-around">
      <div className="w-[45%] border bg-white rounded-xl shadow pb-2">
        <div className="w-full bg-indigo-600 rounded-t-xl p-3 h-[10%]">
            <h6 className="text-xl text-white font-semibold text-center">Calculate Salary</h6>
        </div>
        <div className=" text-gray-700 border w-[95%] mx-auto flex h-[70%] my-5">
          <div className="w-[50%] h-[100%] border-r">
            <div className="border-b h-[20%] pl-4 py-4 text-gray-600 font-bold">Base Salary</div>
            <div className="border-b h-[20%] pl-4 py-4 text-gray-600 font-semibold">Conveyance</div>
            <div className="border-b h-[20%] pl-4 py-4 text-gray-600 font-semibold">Bonus</div>
            <div className="border-b h-[20%] pl-4 py-4 text-gray-600 font-semibold">Advance</div>
            <div className="h-[20%] pl-4 py-4 text-gray-600 font-semibold">Fine</div>
          </div>
          <div className="w-[50%] h-full">
            <div className="border-b h-[20%] pl-4 py-4">{baseSalary} /-</div>
            <div className="border-b h-[20%] ">
            <input
              type="number"
              value={conv}
              onChange={(e) => setConv(Number(e.target.value))}
              className="w-[85%] rounded-bl ml-2 pt-4 pl-2  border-b border-gray-400"
            />
            </div>
            <div className="border-b h-[20%]">
            <input
              type="number"
              value={bon}
              onChange={(e) => setBon(Number(e.target.value))}
              className="w-[85%] rounded-bl ml-2 pt-4 pl-2  border-b border-gray-400"
            />
            </div>
            <div className="border-b h-[20%]">
            <input
              type="number"
              value={adv}
              onChange={(e) => setAdv(Number(e.target.value))}
              className="w-[85%] rounded-bl ml-2 pt-4 pl-2  border-b border-gray-400"
            />
            </div>
            <div className=" h-[20%]">
            <input
              type="number"
              value={fn}
              onChange={(e) => setFn(Number(e.target.value))}
              className="w-[85%] rounded-bl ml-2 pt-4 pl-2  border-b border-gray-400"
            />
            </div>
          </div>
        </div>

        <div className="flex justify-end  pr-3">
          <button
            className="bg-gray-600 text-white p-2 rounded hover:bg-gray-700"
            // onClick={handleCalculateSalary}
            onClick = {()=>{
              handleCalculateSalary(),
              setShowBreakdown(true);
            }}
          >
            Calculate Salary
          </button>
        </div>
      </div>
        {showBreakdow &&
        <div className="w-[45%]  rounded-xl border bg-white shadow pb-2">
        <div className="w-full bg-indigo-600 rounded-t-xl p-3 h-[10%]">
            <h6 className="text-xl text-white font-semibold text-center">Salary Breakdown</h6>
        </div>
        <div className="h-[70%] bg-gray-50 w-[95%] mx-auto my-5 border flex">
            <div className="w-[70%]">
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 font-semibold text-gray-600">Base Salary</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 font-semibold text-gray-600">Days Attended</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 flex  flex-1 text-gray-600">
                    <h6 className="font-semibold ">Calculated Salary: </h6>
                    <span className="pl-1 text-md">{baseSalary} ÷ 26 x {daysAttended} </span>
                </div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 font-semibold text-gray-600">+ Conveyance</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 font-semibold text-gray-600">+ Bonus</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 font-semibold text-gray-600">- Advance</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 font-semibold text-gray-600">- Fine</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 font-bold text-gray-800">Total</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 font-semibold text-gray-600">Payment Mode</div>
                <div className="w-[100%] h-[10%] pl-4 pt-1 font-semibold text-gray-600">Paid in Cash</div>
            </div>
            <div className="w-[30%] border-l">
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 text-gray-600">{baseSalary} /-</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 text-gray-600">{daysAttended}</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 text-gray-600">{Math.round(calculatedSalary)}/-</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 text-gray-600">{conv} /-</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 text-gray-600">{bon} /-</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 text-gray-600">{adv} /-</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 text-gray-600">{fn} /-</div>
                <div className="w-[100%] h-[10%] border-b pl-4 pt-1 text-gray-600 ">{calculatedTotalSalary} /-</div>
                <div className="w-[100%] h-[10%] border-b text-gray-600">
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value as "NEFT" | "UPI")}
                    className="w-full h-full pl-3"
                  >
                    <option value="NEFT">NEFT</option>
                    <option value="UPI">UPI</option>
                  </select>
                </div>
                <div className="w-[100%] h-[10%]  text-gray-600">
                  <input
                    type="number"
                    value={cash}
                    onChange={(e) => setCash(Number(e.target.value))}
                    className="w-[85%] ml-2  pl-2 border-b rounded-bl border-gray-400"
                  />
                </div>
            </div>
        </div>
        <div className="w-full h-[10%] flex justify-end items-center space-x-2 px-3">
            <button
             onClick={handleSavePayslip}
             disabled={calculatedTotalSalary === null}
             className="p-2 bg-green-500 text-white hover:bg-green-600 border border-green-500 rounded"
            >
            Generate Payslip
            </button>
            <button
              onClick={() => latestPayslipId && navigate(`/payslip/${latestPayslipId}`)}
              disabled={!latestPayslipId} // disabled if no payslip generated yet
              className={`p-2 border rounded px-6 text-white ${
                latestPayslipId
                  ? "bg-indigo-500 hover:bg-blue-600 border-blue-500"
                  : "bg-gray-300 border-gray-400 cursor-not-allowed"
              }`}
            >
              View Payslip
            </button>

        </div>
    </div>
        }
    </div>
  );
}

export default React.memo(Calculator);

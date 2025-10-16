import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "../../supabase";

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

  const [calculatedTotalSalary, setCalculatedTotalSalary] = useState<number | null>(null);

  // Update inputs if props change (initial load or external change)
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
      const [monthName, year] = selectedMonthYear.split(" ");
      const monthIndex = monthNames.indexOf(monthName);
      if (monthIndex === -1 || isNaN(Number(year))) {
        throw new Error("Invalid month/year format");
      }

      const monthYearDate = new Date(Number(year), monthIndex, 1);
      const daysAttended = fullDays + halfDays / 2;
      const calculatedSalary = (baseSalary / 26) * daysAttended;

      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const { error } = await supabase.from("Payslip").insert([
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
      ]);

      if (error) throw error;
      alert("Payslip saved successfully!");
    } catch (err: any) {
      console.error(err);
      alert("Failed to save payslip: " + err.message);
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
    <div className="p-6 border rounded-xl bg-gray-50 mt-6 shadow-sm">
      <h4 className="text-xl font-semibold text-indigo-600 mb-4">Salary Breakdown</h4>
      <div className="grid grid-cols-2 gap-4 text-gray-700">
        <p><strong>Base Salary:</strong> ₹{baseSalary}</p>
        <p><strong>Days Attended:</strong> {daysAttended}</p>
        <p><strong>Full Days:</strong> {fullDays}</p>
        <p><strong>Half Days:</strong> {halfDays}</p>
        <p><strong>Calculated Salary:</strong> ₹{Math.round(calculatedSalary)}</p>
      </div>

      <div className="border-t mt-4 pt-4 grid grid-cols-2 gap-4">
        <label className="flex justify-between items-center">
          <span>Conveyance:</span>
          <input
            type="number"
            value={conv}
            onChange={(e) => setConv(Number(e.target.value))}
            className="border rounded px-2 py-1 w-28 text-right"
          />
        </label>
        <label className="flex justify-between items-center">
          <span>Bonus:</span>
          <input
            type="number"
            value={bon}
            onChange={(e) => setBon(Number(e.target.value))}
            className="border rounded px-2 py-1 w-28 text-right"
          />
        </label>
        <label className="flex justify-between items-center">
          <span>Advance:</span>
          <input
            type="number"
            value={adv}
            onChange={(e) => setAdv(Number(e.target.value))}
            className="border rounded px-2 py-1 w-28 text-right"
          />
        </label>
        <label className="flex justify-between items-center">
          <span>Fine:</span>
          <input
            type="number"
            value={fn}
            onChange={(e) => setFn(Number(e.target.value))}
            className="border rounded px-2 py-1 w-28 text-right"
          />
        </label>
        <label className="flex justify-between items-center">
          <span>Paid in Cash:</span>
          <input
            type="number"
            value={cash}
            onChange={(e) => setCash(Number(e.target.value))}
            className="border rounded px-2 py-1 w-28 text-right"
          />
        </label>
        <label className="flex justify-between items-center">
          <span>Payment Mode:</span>
          <select
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value as "NEFT" | "UPI")}
            className="border rounded px-2 py-1 w-28 text-right"
          >
            <option value="NEFT">NEFT</option>
            <option value="UPI">UPI</option>
          </select>
        </label>
      </div>

      <div className="mt-6 text-right">
        {calculatedTotalSalary !== null && (
          <p className="text-lg font-semibold text-gray-800">
            Total Salary: <span className="text-indigo-600">₹{calculatedTotalSalary}</span>
          </p>
        )}
        <div className="flex justify-end gap-3 mt-4">
          <button
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            onClick={handleCalculateSalary}
          >
            Calculate Salary
          </button>
          <button
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-50"
            onClick={handleSavePayslip}
            disabled={calculatedTotalSalary === null}
          >
            Save Payslip
          </button>
        </div>
      </div>
    </div>
  );
}

export default React.memo(Calculator);

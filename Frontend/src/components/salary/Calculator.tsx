import { useState, useEffect } from "react";

interface CalculatorProps {
  userId: number;
  baseSalary: number;
  fullDays: number;
  halfDays: number;
  conveyance?: number;
  bonus?: number;
  advance?: number;
  fine?: number;
}


export default function Calculator({
  userId,
  baseSalary,
  fullDays,
  halfDays,
  conveyance = 0,
  bonus = 0,
  advance = 0,
  fine = 0,
}: CalculatorProps) {
  // Local states for editable fields
  const [conv, setConv] = useState(conveyance);
  const [bon, setBon] = useState(bonus);
  const [adv, setAdv] = useState(advance);
  const [fn, setFn] = useState(fine);

  // Days attended and calculated salary
  const daysAttended = fullDays + halfDays / 2;
  const calculatedSalary = (baseSalary / 26) * daysAttended;

  // Total salary calculation
  const totalSalary = Math.round(calculatedSalary + conv + bon - adv - fn);

  // Reset allowances when base props change
  useEffect(() => {
    setConv(conveyance);
    setBon(bonus);
    setAdv(advance);
    setFn(fine);
  }, [baseSalary, fullDays, halfDays]);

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
      </div>

      <div className="mt-6 text-right">
        <p className="text-lg font-semibold text-gray-800">
          Total Salary: <span className="text-indigo-600">₹{totalSalary}</span>
        </p>

        <button
          className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          onClick={() => alert(`Total Salary: ₹${totalSalary}`)}
        >
          Save Payslip
        </button>
      </div>
    </div>
  );
}

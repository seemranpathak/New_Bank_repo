import { useEffect, useState } from "react";
import { supabase } from "../../supabase";

interface Payslip {
  payslip_id: number;
  payslip_month_year: string;
  payslip_total_salary: number;
  payslip_payment_mode: string;
}

export default function UserPayslips() {
  const [payslips, setPayslips] = useState<Payslip[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPayslips = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("Payslip")
        .select("*");

      if (error) throw error;

      const formatted = data.map((item: any) => ({
        payslip_id: item.payslip_id,
        payslip_month_year: item.payslip_month_year,
        payslip_total_salary: item.payslip_total_salary,
        payslip_payment_mode: item.payslip_payment_mode,
      }));

      setPayslips(formatted);
    } catch (err) {
      console.error("Error fetching payslips:", err);
      setPayslips([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPayslips();
  }, []);

  return (
    <section className="w-full mx-auto h-[100%] border rounded-3xl shadow">
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <div className="flex justify-between items-center border-b mb-6">
          <h2 className="text-4xl font-bold text-indigo-600 mb-4 w-[70%]">
            Payslips
          </h2>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading payslips...</p>
        ) : payslips.length === 0 ? (
          <p className="text-gray-500">No payslips found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border text-center border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="px-4 py-2">Sr.No.</th>
                  <th className="px-4 py-2">Month/Year</th>
                  <th className="px-4 py-2">Salary</th>
                  <th className="px-4 py-2">Payment Mode</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {payslips.map((payslip, index) => (
                  <tr
                    key={payslip.payslip_id}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">
                      {new Date(payslip.payslip_month_year).toLocaleDateString(
                        "en-GB",
                        { month: "short", year: "numeric" }
                      )}
                    </td>
                    <td className="px-4 py-2">₹{payslip.payslip_total_salary}</td>
                    <td className="px-4 py-2">{payslip.payslip_payment_mode}</td>
                    <td className="px-4 py-2"><button className="px-5 py-1 bg-indigo-600 rounded-lg text-white">Actions</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

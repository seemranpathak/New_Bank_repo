import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../../supabase";
import PLJLogo from "../../assets/lawjunction-logo.png";
import { SlPrinter } from "react-icons/sl";
import { motion } from "framer-motion";


interface PayslipPageProps {
  employeeId: number;
  employeeName: string;
  doj: string;
  usertype: string;
  pan: string;
  paymentMode: string;
  bankName: string;
  accountNo: string;
  monthYear: string;
  baseSalary: number;
  daysAttended: number;
  calculatedSalary: number;
  conveyance: number;
  bonus: number;
  advance: number;
  fine: number;
  totalSalary: number;
  paidInCash: number;
}

const PayslipPage: React.FC = () => {
  const { payslip_id } = useParams<{ payslip_id: string }>();
  const [data, setData] = useState<PayslipPageProps | null>(null);
  const [loading, setLoading] = useState(true);

  const safe = (num: number | undefined) => num ?? 0;

  const fetchUser = async (userId: number) => {
    const { data: user, error } = await supabase
      .from("Users")
      .select("name, dob, bank_name, bank_acc_name, bank_acc_number, base_salary, usertype")
      .eq("userid", userId)
      .single();

    if (error) {
      console.error("Error fetching user:", error);
      return null;
    }
    return user;
  };

  const fetchPayslip = async () => {
    if (!payslip_id) return;

    const { data: payslip, error } = await supabase
      .from("Payslip")
      .select("*")
      .eq("payslip_id", payslip_id)
      .single();

    if (error) {
      console.error("Error fetching payslip:", error);
      setLoading(false);
      return;
    }

    const user = await fetchUser(payslip.payslip_userid);

    setData({
      employeeId: payslip.payslip_userid,
      employeeName: user?.name ?? payslip.employee_name ?? "N/A",
      doj: payslip.employee_doj ?? user?.dob ?? "N/A",
      usertype: user?.usertype ?? "N/A",
      pan: payslip.employee_pan ?? "N/A",
      paymentMode: payslip.payslip_payment_mode,
      bankName: user?.bank_name ?? payslip.employee_bank_name ?? "N/A",
      accountNo: user?.bank_acc_number ?? payslip.employee_account_no ?? "N/A",
      monthYear: payslip.payslip_month_year,
      baseSalary: payslip.payslip_base_salary ?? user?.base_salary ?? 0,
      daysAttended: payslip.payslip_days_attended,
      calculatedSalary: payslip.payslip_calculated_salary,
      conveyance: payslip.payslip_conveyance,
      bonus: payslip.payslip_bonus,
      advance: payslip.payslip_advance,
      fine: payslip.payslip_fine,
      totalSalary: payslip.payslip_total_salary,
      paidInCash: payslip.payslip_incash,
    });

    setLoading(false);
  };

  useEffect(() => {
    fetchPayslip();
  }, [payslip_id]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div className="p-5 text-gray-500">Loading payslip...</div>;
  if (!data) return <div className="p-5 text-red-500">Payslip not found.</div>;

  const paidByCheque = safe(data.totalSalary) - safe(data.paidInCash);

  const numberToWords = (num: number) => {
    const a = [
      "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
      "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
      "Sixteen", "Seventeen", "Eighteen", "Nineteen"
    ];
    const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    const numToWords = (n: number): string => {
      if (n < 20) return a[n];
      if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
      if (n < 1000) return a[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " and " + numToWords(n % 100) : "");
      if (n < 100000) return numToWords(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + numToWords(n % 1000) : "");
      if (n < 10000000) return numToWords(Math.floor(n / 100000)) + " Lakh" + (n % 100000 ? " " + numToWords(n % 100000) : "");
      return numToWords(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 ? " " + numToWords(n % 10000000) : "");
    };

    return numToWords(num) + " Only";
  };

  return (
    <div className="bg-gray-50 min-h-screen relative">
      {/* 📄 Payslip content */}
      <div
        id="payslip-content"
        className="w-full mx-auto bg-white p-8 border border-gray-300 shadow-lg print:shadow-none print:border-none"
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <img src={PLJLogo} alt="Company Logo" className="h-20" />
          <div className="text-center flex-1">
            <h1 className="text-2xl font-bold">
              Proficient Law Junction (India) Pvt Ltd
            </h1>
            <p className="text-sm text-gray-700 mt-1">
              Office No 4, Bhatt Building, Old Nagar Das Road, Andheri East,
              Mumbai, Maharashtra
              <br />
              Phone: 022-28347177
            </p>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-center mb-6">
          Payslip for Month {data.monthYear}
        </h2>

        {/* Employee Info */}
        <div className="grid grid-cols-2 gap-4 mb-6 text-gray-700 text-sm">
          <div className="flex justify-between border-b py-2">
            <span>Employee ID:</span>
            <span className="font-semibold">{data.employeeId}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span>Employee Name:</span>
            <span className="font-semibold">{data.employeeName}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span>Date of Joining:</span>
            <span className="font-semibold">{data.doj}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span>Designation:</span>
            <span className="font-semibold">{data.usertype}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span>PAN Card No.:</span>
            <span className="font-semibold">{data.pan}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span>Mode of Payment:</span>
            <span className="font-semibold">{data.paymentMode}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span>Bank Name:</span>
            <span className="font-semibold">{data.bankName}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span>Account No.:</span>
            <span className="font-semibold">{data.accountNo}</span>
          </div>
        </div>

        {/* Salary Table */}
        <table className="w-full border border-gray-300 border-collapse text-sm text-gray-700 mb-6">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-left">Particulars</th>
              <th className="border px-4 py-2 text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">
                Salary ({safe(data.daysAttended)} days)
              </td>
              <td className="border px-4 py-2 text-right">
                {safe(data.calculatedSalary).toFixed(2)}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Conveyance</td>
              <td className="border px-4 py-2 text-right">
                {safe(data.conveyance).toFixed(2)}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Incentive / Bonus</td>
              <td className="border px-4 py-2 text-right">
                {safe(data.bonus).toFixed(2)}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Advance</td>
              <td className="border px-4 py-2 text-right">
                {safe(data.advance).toFixed(2)}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Fine</td>
              <td className="border px-4 py-2 text-right">
                {safe(data.fine).toFixed(2)}
              </td>
            </tr>
            <tr className="font-bold">
              <td className="border px-4 py-2 text-right">Total</td>
              <td className="border px-4 py-2 text-right">
                {safe(data.totalSalary).toFixed(2)}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2 text-right">Paid By Cash</td>
              <td className="border px-4 py-2 text-right">
                {safe(data.paidInCash).toFixed(2)}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2 text-right">
                Paid By {data.paymentMode}
              </td>
              <td className="border px-4 py-2 text-right">
                {paidByCheque.toFixed(2)}
              </td>
            </tr>
            <tr>
              <td className="border px-4 py-2" colSpan={2}>
                In Words: <b>{numberToWords(safe(data.totalSalary))}</b>
              </td>
            </tr>
          </tbody>
        </table>

        <p className="text-center text-gray-500 font-mono text-sm">
          This is a computer generated payslip. No signature required.
        </p>
      </div>

      {/* 🖨️ Fixed Print Button */}
    <motion.button
      onClick={handlePrint}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 800, damping: 10 }}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white font-semibold p-4 text-2xl rounded-full shadow-lg print:hidden shadow-gray-200"
    >
      <span className="hover:animate-pulse">
        <SlPrinter />
      </span>
    </motion.button>
    </div>
  );
};

export default PayslipPage;

import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import html2pdf from "html2pdf.js";
import PayslipPage from "./Payslip";

interface Payslip {
  payslip_id: number;
  payslip_userid: number;
  payslip_month_year: string;
  payslip_total_salary: number;
  payslip_payment_mode?: string;
}

interface User {
  userid: number;
  name: string;
  usertype?: string;
}

export default function UserPayslips() {
  const [payslips, setPayslips] = useState<Payslip[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [filteredPayslips, setFilteredPayslips] = useState<Payslip[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterMonth, setFilterMonth] = useState<string>("");
  const [filterYear, setFilterYear] = useState<string>("");
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
  const [currentUserType, setCurrentUserType] = useState<string>("User"); // default

  const handleToggle = (id: number) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const getUserName = (userId: number) => {
    const user = users.find((u) => u.userid === userId);
    return user ? user.name : "Unknown";
  };

  useEffect(() => {
    fetchCurrentUser();
    fetchUsers();
    fetchPayslips();
  }, []);

const fetchCurrentUser = async () => {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return;

  const { data: userData, error: userError } = await supabase
    .from("Users")
    .select("usertype")
    .eq("auth_id", data.user.id)
    .single();

  if (!userError && userData) setCurrentUserType(userData.usertype);
};


  const fetchUsers = async () => {
    const { data, error } = await supabase.from("Users").select("userid, name");
    if (!error && data) setUsers(data);
  };

  const fetchPayslips = async () => {
    const { data, error } = await supabase
      .from("Payslip")
      .select(
        "payslip_id, payslip_userid, payslip_month_year, payslip_total_salary, payslip_payment_mode"
      );
    if (!error && data) {
      setPayslips(data);
      setFilteredPayslips(data);
    }
    setLoading(false);
  };

  // Filter payslips
  useEffect(() => {
    let filtered = [...payslips];
    if (filterMonth) {
      filtered = filtered.filter(
        (p) => new Date(p.payslip_month_year).getMonth() + 1 === Number(filterMonth)
      );
    }
    if (filterYear) {
      filtered = filtered.filter(
        (p) => new Date(p.payslip_month_year).getFullYear() === Number(filterYear)
      );
    }
    setFilteredPayslips(filtered);
  }, [filterMonth, filterYear, payslips]);

  // Download PDF
  const handleDownload = async (payslip: Payslip) => {
    const { data: fullPayslip } = await supabase
      .from("Payslip")
      .select("*")
      .eq("payslip_id", payslip.payslip_id)
      .single();
    const { data: user } = await supabase
      .from("Users")
      .select("name, dob, bank_name, bank_acc_number, base_salary, usertype")
      .eq("userid", fullPayslip!.payslip_userid)
      .single();

    if (!fullPayslip || !user) return;

    const payslipData = {
      employeeId: fullPayslip.payslip_userid,
      employeeName: user.name,
      doj: user.dob,
      usertype: user.usertype,
      pan: fullPayslip.employee_pan ?? "N/A",
      paymentMode: fullPayslip.payslip_payment_mode,
      bankName: user.bank_name,
      accountNo: user.bank_acc_number,
      monthYear: fullPayslip.payslip_month_year,
      baseSalary: fullPayslip.payslip_base_salary ?? user.base_salary ?? 0,
      daysAttended: fullPayslip.payslip_days_attended,
      calculatedSalary: fullPayslip.payslip_calculated_salary,
      conveyance: fullPayslip.payslip_conveyance,
      bonus: fullPayslip.payslip_bonus,
      advance: fullPayslip.payslip_advance,
      fine: fullPayslip.payslip_fine,
      totalSalary: fullPayslip.payslip_total_salary,
      paidInCash: fullPayslip.payslip_incash,
    };

    // Render PayslipPage temporarily
    const container = document.createElement("div");
    document.body.appendChild(container);
    import("react-dom/client").then(({ createRoot }) => {
      const root = createRoot(container);
      root.render(<PayslipPage payslipData={payslipData} />);

      setTimeout(() => {
        html2pdf()
          .set({
            margin: 0.5,
            filename: `Payslip-${user.name}-${new Date(
              fullPayslip.payslip_month_year
            ).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}.pdf`,
            html2canvas: { scale: 2 },
            jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
          })
          .from(container)
          .save()
          .finally(() => {
            root.unmount();
            document.body.removeChild(container);
          });
      }, 100);
    });
  };

  return (
    <section className="w-full mx-auto h-[100%] border rounded-3xl shadow">
      <div className="card-theme rounded-3xl shadow-lg p-8">
        {/* Title + Filters */}
        <div className="flex justify-between items-center border-b mb-6">
          <h2 className="text-4xl font-bold text-indigo-600 mb-4">Payslips</h2>
          <div className="flex gap-2">
            <select
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="border rounded p-1"
            >
              <option value="">Month</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>
                  {new Date(0, m - 1).toLocaleString("en-GB", { month: "short" })}
                </option>
              ))}
            </select>
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className="border rounded p-1"
            >
              <option value="">Year</option>
              {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <p className="text-gray-500">Loading payslips...</p>
        ) : filteredPayslips.length === 0 ? (
          <p className="text-gray-500">No payslips found.</p>
        ) : (
          <div className="rounded-xl overflow-x-auto">
            <table className="min-w-full border text-center border-gray-200">
              <thead className="bg-indigo-600 text-white rounded-xl">
                <tr>
                  <th className="px-4 py-2">Sr.No.</th>
                  {currentUserType === "Admin" && <th className="px-4 py-2">Employee</th>}
                  <th className="px-4 py-2">Month/Year</th>
                  <th className="px-4 py-2">Salary</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayslips.map((payslip, index) => (
                  <tr
                    key={payslip.payslip_id}
                    className="border-b hover:bg-gray-50 cursor-pointer relative"
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    {currentUserType === "Admin" && (
                      <td className="px-4 py-2">{getUserName(payslip.payslip_userid)}</td>
                    )}
                    <td className="px-4 py-2">
                      {new Date(payslip.payslip_month_year).toLocaleDateString("en-GB", {
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-2">₹{payslip.payslip_total_salary}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleToggle(payslip.payslip_id)}
                        className="px-5 py-1 bg-indigo-600 rounded-lg text-white"
                      >
                        Actions
                      </button>
                      {openDropdownId === payslip.payslip_id && (
                        <div className="absolute translate-x-9 bg-gray-50 shadow-lg flex flex-col rounded-lg mt-2 border border-gray-400 w-32 z-10">
                          <button
                            onClick={() =>
                              window.open(`/payslip/${payslip.payslip_id}`, "_blank")
                            }
                            className="w-full py-2 rounded-t-lg hover:bg-green-600 hover:text-white"
                          >
                            View
                          </button>
                          <div className="mx-auto w-[40%] border-b border-gray-300"/>
                          <button
                            onClick={() => handleDownload(payslip)}
                            className="w-full py-2 rounded-b-lg hover:bg-blue-600 hover:text-white"
                          >
                            Download
                          </button>
                        </div>
                      )}
                    </td>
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

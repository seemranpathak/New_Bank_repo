import { useEffect, useState } from "react";
import { supabase } from "../../supabase";

interface Payslip {
  payslip_id: number;
  payslip_month_year: string;
  payslip_total_salary: number;
  payslip_payment_mode: string;
  payslip_userid: number;
}

interface Users {
  userid: number;
  name: string;
}

export default function UserPayslips() {
  const [payslips, setPayslips] = useState<Payslip[]>([]);
  const [users, setUsers] = useState<Users[]>([]);
  const [filteredPayslips, setFilteredPayslips] = useState<Payslip[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterMonth, setFilterMonth] = useState<string>("");
  const [filterYear, setFilterYear] = useState<string>("");
  const [isAdmin, setIsAdmin] = useState<boolean>(false); // ✅ simpler role flag

  useEffect(() => {
    fetchUserRole();
    fetchUsers();
    fetchPayslips();
  }, []);

  // ✅ Fetch and check if current user is Admin
  const fetchUserRole = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data, error } = await supabase
        .from("Users")
        .select("usertype")
        .eq("auth_id", user.id) // ✅ match auth_id to logged-in user's id
        .single();

      if (!error && data?.usertype === "Admin") setIsAdmin(true);
    }
  };

  // 🧩 Fetch Users
  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from("Users")
        .select("userid, name");
      if (error) throw error;
      setUsers(data || []);
    } catch (err) {
      console.error("Error fetching users:", err);
      setUsers([]);
    }
  };

  // 💰 Fetch Payslips
  const fetchPayslips = async () => {
    try {
      const { data, error } = await supabase
        .from("Payslip")
        .select(
          "payslip_id, payslip_month_year, payslip_total_salary, payslip_payment_mode, payslip_userid"
        );
      if (error) throw error;

      const formatted = data.map((item: any) => ({
        payslip_id: item.payslip_id,
        payslip_month_year: item.payslip_month_year,
        payslip_total_salary: item.payslip_total_salary,
        payslip_payment_mode: item.payslip_payment_mode,
        payslip_userid: item.payslip_userid,
      }));

      setPayslips(formatted);
      setFilteredPayslips(formatted);
    } catch (err) {
      console.error("Error fetching payslips:", err);
      setPayslips([]);
      setFilteredPayslips([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔍 Filtering Logic
  useEffect(() => {
    let filtered = payslips;

    if (filterMonth) {
      filtered = filtered.filter(
        (p) =>
          new Date(p.payslip_month_year).getMonth() + 1 === Number(filterMonth)
      );
    }

    if (filterYear) {
      filtered = filtered.filter(
        (p) =>
          new Date(p.payslip_month_year).getFullYear() === Number(filterYear)
      );
    }

    setFilteredPayslips(filtered);
  }, [filterMonth, filterYear, payslips]);

  const getUserName = (userId: number) => {
    const user = users.find((u) => u.userid === userId);
    return user ? user.name : "Unknown";
  };

  return (
    <section className="w-full mx-auto h-[100%] border rounded-3xl shadow">
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <div className="flex justify-between items-center border-b mb-6">
          <h2 className="text-4xl font-bold text-indigo-600 mb-4 w-[50%]">
            Payslips
          </h2>

          {/* 🔽 Filters */}
          <div className="flex gap-3">
            <select
              className="border rounded-lg px-3 py-2"
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
            >
              <option value="">All Months</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(0, i).toLocaleString("en", { month: "long" })}
                </option>
              ))}
            </select>

            <select
              className="border rounded-lg px-3 py-2"
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
            >
              <option value="">All Years</option>
              {Array.from(
                new Set(
                  payslips.map((p) =>
                    new Date(p.payslip_month_year).getFullYear()
                  )
                )
              ).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading payslips...</p>
        ) : filteredPayslips.length === 0 ? (
          <p className="text-gray-500">No payslips found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border text-center border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="px-4 py-2">Sr.No.</th>
                  {isAdmin && <th className="px-4 py-2">Employee</th>}
                  <th className="px-4 py-2">Month/Year</th>
                  <th className="px-4 py-2">Salary</th>
                  <th className="px-4 py-2">Payment Mode</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayslips.map((payslip, index) => (
                  <tr
                    key={payslip.payslip_id}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    {isAdmin && (
                      <td className="px-4 py-2">
                        {getUserName(payslip.payslip_userid)}
                      </td>
                    )}
                    <td className="px-4 py-2">
                      {new Date(payslip.payslip_month_year).toLocaleDateString(
                        "en-GB",
                        { month: "short", year: "numeric" }
                      )}
                    </td>
                    <td className="px-4 py-2">₹{payslip.payslip_total_salary}</td>
                    <td className="px-4 py-2">{payslip.payslip_payment_mode}</td>
                    <td className="px-4 py-2">
                      <button className="px-5 py-1 bg-indigo-600 rounded-lg text-white">
                        Actions
                      </button>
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

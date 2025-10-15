import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import Calendar from "../../components/salary/Calendar";
import Calculator from "../../components/salary/Calculator";

interface User {
  userid: number;
  name: string;
  base_salary: number;
}

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

export default function SalaryCalculator() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<number | null>(() => {
    const saved = localStorage.getItem("selectedUser");
    return saved ? Number(saved) : null;
  });
  const [showCalendar, setShowCalendar] = useState<boolean>(() => !!localStorage.getItem("selectedUser"));
  const [selectedMonthYear, setSelectedMonthYear] = useState<string>(() => {
    const saved = localStorage.getItem("selectedMonthYear");
    if (saved) return saved;
    const now = new Date();
    return `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
  });

  const [fullDays, setFullDays] = useState<number>(0);
  const [halfDays, setHalfDays] = useState<number>(0);
  const [baseSalary, setBaseSalary] = useState<number>(0);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from("Users")
        .select("userid, name, base_salary")
        .eq("usertype", "Relationship-Manager");

      if (error) console.error("Error fetching users:", error);
      else setUsers(data || []);
    };

    fetchUsers();
  }, []);

  const handleShow = async () => {
    if (!selectedUser) {
      alert("Please select a user first!");
      return;
    }

    localStorage.setItem("selectedUser", selectedUser.toString());
    localStorage.setItem("selectedMonthYear", selectedMonthYear);

    // Extract month & year
    const [monthName, year] = selectedMonthYear.split(" ");
    const month = monthNames.indexOf(monthName) + 1;

    // Get start & end date of month
    const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
    const endDate = new Date(Number(year), month, 0).toISOString().split("T")[0];

    // Fetch attendance for this user & month
    const { data: attendanceData, error: attendanceError } = await supabase
      .from("Attendance")
      .select("atdn_type")
      .eq("user_id", selectedUser)
      .gte("signin_dt", startDate)
      .lte("signin_dt", endDate);

    if (attendanceError) {
      console.error("Error fetching attendance:", attendanceError);
      return;
    }

    const fullCount = attendanceData?.filter((a: any) => a.atdn_type === "Full Day").length || 0;
    const halfCount = attendanceData?.filter((a: any) => a.atdn_type === "Half Day").length || 0;

    setFullDays(fullCount);
    setHalfDays(halfCount);

    // ✅ Fetch base salary from Users table
    const { data: userData, error: userError } = await supabase
      .from("Users")
      .select("base_salary")
      .eq("userid", selectedUser)
      .single();

    if (userError) console.error("Error fetching base salary:", userError);
    else setBaseSalary(userData?.base_salary || 0);

    setShowCalendar(true);
  };

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const userId = Number(e.target.value);
    setSelectedUser(userId);
    setShowCalendar(false);
    localStorage.setItem("selectedUser", userId.toString());
  };

  const handleMonthYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMonthYear(e.target.value);
    setShowCalendar(false);
    localStorage.setItem("selectedMonthYear", e.target.value);
  };

  const [monthName, year] = selectedMonthYear.split(" ");
  const monthIndex = monthNames.indexOf(monthName);
  const initialDate = `${year}-${String(monthIndex + 1).padStart(2, "0")}-01`;

  // Generate last 5 years month-year options
  const monthYearOptions: string[] = [];
  const now = new Date();
  for (let y = now.getFullYear(); y >= now.getFullYear() - 4; y--) {
    for (let m = 11; m >= 0; m--) {
      monthYearOptions.push(`${monthNames[m]} ${y}`);
    }
  }

  return (
    <section className="w-full min-h-[100vh] rounded-3xl shadow border pb-8 bg-white">
      <div className="pt-8 px-8 flex items-center justify-between">
        <h3 className="text-4xl text-indigo-600 font-bold">Salary Calculator</h3>

        <div className="flex items-center gap-4">
          <select
            value={selectedUser || ""}
            onChange={handleUserChange}
            className="border rounded px-4 py-2"
          >
            <option value="">Select User</option>
            {users.map((user) => (
              <option key={user.userid} value={user.userid}>
                {user.name}
              </option>
            ))}
          </select>

          <select
            value={selectedMonthYear}
            onChange={handleMonthYearChange}
            className="border rounded px-4 py-2"
          >
            {monthYearOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <button
            onClick={handleShow}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Show
          </button>
        </div>
      </div>

      <div className="border-b mx-8 mt-6 mb-6" />

      {showCalendar && selectedUser && (
        <div className="px-2">
          <Calendar selectedUser={selectedUser} initialDate={initialDate} baseSalary={baseSalary} />

          <Calculator
            userId={selectedUser}
            baseSalary={baseSalary}
            fullDays={fullDays}
            halfDays={halfDays}
            selectedMonthYear={selectedMonthYear}
            conveyance={0}
            bonus={0}
            advance={0}
            fine={0}
          />
        </div>
      )}
    </section>
  );
}

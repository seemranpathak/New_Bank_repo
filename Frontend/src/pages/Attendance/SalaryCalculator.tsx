import { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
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
  const location = useLocation();

  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<number | "">("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [selectedMonthYear, setSelectedMonthYear] = useState<string>(() => {
    const now = new Date();
    return `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
  });

  const [fullDays, setFullDays] = useState<number>(0);
  const [halfDays, setHalfDays] = useState<number>(0);
  const [baseSalary, setBaseSalary] = useState<number>(0);

  // Fetch users once
  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from("Users")
        .select("userid, name, base_salary")
        .eq("usertype", "Relationship-Manager");
      if (error) console.error(error);
      else setUsers(data || []);
    };
    fetchUsers();
  }, []);

  // Restore from localStorage on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("selectedUser");
    const savedMonthYear = localStorage.getItem("selectedMonthYear");

    if (savedUser) setSelectedUser(Number(savedUser));
    if (savedMonthYear) setSelectedMonthYear(savedMonthYear);

    if (savedUser && savedMonthYear) {
      handleShowOnRefresh(Number(savedUser), savedMonthYear);
    }
  }, []);

  // ✅ Clear only when leaving this page (not on refresh)
  useEffect(() => {
    return () => {
      if (!location.pathname.includes("/salary-calculator")) {
        localStorage.removeItem("selectedUser");
        localStorage.removeItem("selectedMonthYear");
      }
    };
  }, [location.pathname]);

  // Memoized fetch function
  const fetchAttendanceAndSalary = useCallback(
    async (user: number, monthYear: string) => {
      const [monthName, year] = monthYear.split(" ");
      const month = monthNames.indexOf(monthName) + 1;

      const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
      const endDate = new Date(Number(year), month, 0).toISOString().split("T")[0];

      const { data: attendanceData, error: attendanceError } = await supabase
        .from("Attendance")
        .select("atdn_type")
        .eq("user_id", user)
        .gte("signin_dt", startDate)
        .lte("signin_dt", endDate);

      if (attendanceError) {
        console.error(attendanceError);
        return;
      }

      setFullDays(attendanceData?.filter((a: any) => a.atdn_type === "Full Day").length || 0);
      setHalfDays(attendanceData?.filter((a: any) => a.atdn_type === "Half Day").length || 0);

      const { data: userData, error: userError } = await supabase
        .from("Users")
        .select("base_salary")
        .eq("userid", user)
        .single();

      if (userError) console.error(userError);
      else setBaseSalary(userData?.base_salary || 0);

      setShowCalendar(true);
      setShowCalculator(true);
    },
    []
  );

  // Memoized Show button click
  const handleShow = useCallback(async () => {
    if (!selectedUser) {
      alert("Please select a user first!");
      return;
    }

    localStorage.setItem("selectedUser", selectedUser.toString());
    localStorage.setItem("selectedMonthYear", selectedMonthYear);

    await fetchAttendanceAndSalary(selectedUser, selectedMonthYear);
  }, [selectedUser, selectedMonthYear, fetchAttendanceAndSalary]);

  // Auto-show on refresh
  const handleShowOnRefresh = useCallback(
    async (user: number, monthYear: string) => {
      await fetchAttendanceAndSalary(user, monthYear);
    },
    [fetchAttendanceAndSalary]
  );

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedUser(value === "" ? "" : Number(value));
    setShowCalendar(false);
    setShowCalculator(false);
  };

  const handleMonthYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMonthYear(e.target.value);
    setShowCalendar(false);
    setShowCalculator(false);
  };

  const [monthName, year] = selectedMonthYear.split(" ");
  const monthIndex = monthNames.indexOf(monthName);
  const initialDate = `${year}-${String(monthIndex + 1).padStart(2, "0")}-01`;

  const monthYearOptions: string[] = [];
  const now = new Date();
  for (let y = now.getFullYear(); y >= now.getFullYear() - 4; y--) {
    for (let m = 11; m >= 0; m--) {
      monthYearOptions.push(`${monthNames[m]} ${y}`);
    }
  }

  return (
    <section className="w-full min-h-[100vh] rounded-3xl shadow border pb-8 card-theme">
      <div className="pt-8 px-8 flex items-center justify-between w-[100%]">
        <h3 className="text-4xl text-indigo-600 font-bold">Salary Calculator</h3>
        <div className="flex items-center gap-4">
          <select
            value={selectedUser}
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
            onClick={() => handleShow()}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Show
          </button>
        </div>
      </div>

      <div className="border-b mx-8 mt-6 mb-6 " />

      {showCalendar && selectedUser !== "" && (
        <div className="px-2">
          <Calendar
            selectedUser={selectedUser as number}
            initialDate={initialDate}
            baseSalary={baseSalary}
            onAttendanceChange={() =>
              fetchAttendanceAndSalary(selectedUser as number, selectedMonthYear)
            }
          />
          {showCalculator && (
            <div className="">
              <Calculator
                userId={selectedUser as number}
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
        </div>
      )}
    </section>
  );
}

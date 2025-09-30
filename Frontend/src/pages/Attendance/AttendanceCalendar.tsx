import { useState, useEffect } from "react";
import { supabase } from "../../supabase";

interface User {
  userid: number;
  name: string;
}

interface AttendanceRecord {
  user_id: number;
  signin_dt: string;
  atdn_type: string;
}

export default function AttendanceCalendar() {
  const year = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1; // 1-based
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonth);
  const [users, setUsers] = useState<User[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);

  const daysInMonth = new Date(year, selectedMonth, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const fetchAttendanceAndUsers = async (month: number) => {
    const daysInMonth = new Date(year, month, 0).getDate();
    const startDate = `${year}-${month.toString().padStart(2, "0")}-01`;
    const endDate = `${year}-${month.toString().padStart(2, "0")}-${daysInMonth} 23:59:59`;


    // Fetch attendance
    const { data: attendanceData, error: attendanceError } = await supabase
      .from("Attendance")
      .select("user_id, signin_dt, atdn_type")
      .gte("signin_dt", startDate)
      .lte("signin_dt", endDate);

    if (attendanceError) {
      console.error("Error fetching attendance:", attendanceError);
      setAttendanceRecords([]);
      setUsers([]);
      return;
    }

    setAttendanceRecords(attendanceData || []);

    // Fetch users who have attendance
    const userIds = [...new Set((attendanceData || []).map((rec) => rec.user_id))];
    if (userIds.length === 0) {
      setUsers([]);
      return;
    }

    const { data: userData, error: userError } = await supabase
      .from("Users")
      .select("userid, name")
      .in("userid", userIds);

    if (userError) {
      console.error("Error fetching users:", userError);
      setUsers([]);
      return;
    }

    setUsers(userData || []);
  };

  useEffect(() => {
    fetchAttendanceAndUsers(selectedMonth);
  }, [selectedMonth]);

// Map attendance for quick access in IST (DB already stores in IST)
const attendanceMap: Record<number, Record<number, string>> = {};
attendanceRecords.forEach((rec) => {
  const date = new Date(rec.signin_dt); // Already in IST
  const day = date.getDate();           // Day in current month
  if (!attendanceMap[rec.user_id]) attendanceMap[rec.user_id] = {};
  attendanceMap[rec.user_id][day] = rec.atdn_type;
});

  const isSunday = (day: number) => {
    const date = new Date(year, selectedMonth - 1, day); // month is 0-based
    return date.getDay() === 0;
    };
  const renderCell = (userId: number, day: number) => {
    const type = attendanceMap[userId]?.[day] || "";
    let content = "\u00A0";
    let colorClass = "text-gray-300";

    switch (type) {
      case "Full Day":
        content = "F";
        colorClass = "text-green-600 bg-green-100";
        break;
      case "Half Day":
        content = "H";
        colorClass = "text-blue-600 bg-blue-100";
        break;
      case "Absent":
        content = "A";
        colorClass = "text-red-600 bg-red-100";
        break;
      case "pending":
        content = "P";
        colorClass = "text-yellow-500 bg-yellow-100";
        break;
    }
    if (isSunday(day)){
        colorClass += " bg-gray-200"
    }

    return (
      <td key={day} className={`border border-gray-400 text-center ${colorClass}`}>
        {content}
      </td>
    );
  };

  return (
    <section className="w-full h-[100%] flex justify-center items-center bg-white rounded-3xl shadow border p-8">
      <div className="w-full h-full">
        {/* Header */}
        <div className="border-b pb-6 h-[10%] flex justify-between items-center">
          <h3 className="text-4xl text-indigo-600 font-bold w-[75%]">Attendance Calendar</h3>
          <div className="w-[25%]">
            <label htmlFor="datefilter" className="w-[45%]">Select Month :</label>
            <select
              id="datefilter"
              className="w-[55%] border"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(year, i).toLocaleString("default", { month: "long", year: "numeric" })}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="h-[87%] mt-6 overflow-auto">
          <div className="w-full h-[5%] flex items-center justify-center border-t border-x font-bold border-solid border-gray-400">
            <h4>
              {new Date(year, selectedMonth - 1).toLocaleString("default", { month: "long", year: "numeric" })}
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[14px] border border-solid border-gray-400 border-collapse">
              <thead>
                <tr>
                  <th className="border-r border-gray-400 border-solid w-[200px] text-center bg-gray-100">
                    Employee Name
                  </th>
                  {daysArray.map((day) => (
                    <th
                        key={day}
                        className={`border-r border-gray-400 text-center min-w-[25px] ${
                        isSunday(day) ? "bg-gray-200" : "bg-gray-100"
                        }`}
                    >
                        {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={daysArray.length + 1} className="text-center py-4 text-gray-500 italic">
                      No attendance records for this month
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.userid}
                        className="hover:bg-orange-200 transition-colors duration-200"
                    >
                        <td className="border-solid border-t border-r border-gray-400 text-center font-medium">
                        {user.name}
                        </td>
                        {daysArray.map((day) => renderCell(user.userid, day))}
                    </tr>
                    ))

                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from "react";
import { supabase } from "../../supabase";

interface AttendanceRecord {
  user_id: number;
  name: string;
  signin_dt: string;
  atdn_type: string;
}

export default function AttendanceCalendar() {
  const year = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonth);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const daysInMonth = new Date(year, selectedMonth, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const fetchAttendance = async (month: number) => {
    setLoading(true);

    try {
      // Logged-in user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User not logged in");

      // Fetch user info
      const { data: userData, error: userErr } = await supabase
        .from("Users")
        .select("userid, usertype")
        .eq("auth_id", user.id)
        .maybeSingle();

      if (userErr || !userData) throw new Error("User info not found");

      const { userid, usertype } = userData;

      // Get access token
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) throw new Error("Session expired");

      // Determine EF action
      const action =
        usertype === "Admin" || usertype === "HOD" ? "fetchAll" : "fetch";

      // Call Edge Function
      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Attendance-calendar",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            action,
            user_id: userid,
            usertype,
          }),
        }
      );

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to fetch attendance");

      // Filter records by month
      const attendanceData = result.attendance || [];
      const monthRecords = attendanceData.filter((rec: AttendanceRecord) => {
        const date = new Date(rec.signin_dt);
        return date.getMonth() + 1 === month && date.getFullYear() === year;
      });

      setAttendanceRecords(monthRecords);
    } catch (e) {
      console.error("Attendance fetch error:", e);
      setAttendanceRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance(selectedMonth);
  }, [selectedMonth]);

  // Build maps
  const attendanceMap: Record<number, Record<number, string>> = {};
  const userMap: Record<number, string> = {};

  attendanceRecords.forEach((rec) => {
    const date = new Date(rec.signin_dt);
    const day = date.getDate();
    if (!attendanceMap[rec.user_id]) attendanceMap[rec.user_id] = {};
    attendanceMap[rec.user_id][day] = rec.atdn_type;
    userMap[rec.user_id] = rec.name || "Unnamed";
  });

  const users = Object.keys(userMap).map((id) => ({
    userid: Number(id),
    name: userMap[Number(id)],
  }));

  const isSunday = (day: number) => {
    const date = new Date(year, selectedMonth - 1, day);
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
    if (isSunday(day)) colorClass += " bg-gray-200";

    return (
      <td key={day} className={`border border-gray-400 text-center ${colorClass}`}>
        {content}
      </td>
    );
  };

  return (
    <section className="w-full min-h-[100vh] flex justify-center card-theme rounded-3xl shadow border p-8">
      <div className="w-full h-full">
        <div className="border-b pb-6 h-[10%] flex justify-between items-center">
          <h3 className="text-4xl text-indigo-600 font-bold w-[75%]">
            Attendance Calendar
          </h3>
          <div className="w-[25%]">
            <label htmlFor="datefilter" className="w-[45%]">
              Select Month :
            </label>
            <select
              id="datefilter"
              className="w-[55%] border"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(year, i).toLocaleString("default", {
                    month: "long",
                    year: "numeric",
                  })}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="h-[87%] mt-6 overflow-auto">
          {loading ? (
            <div className="text-center text-gray-500 italic">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-[14px] border border-solid border-gray-400 border-collapse">
                <thead>
                  <tr>
                    <th className="border-r border-gray-400 w-[200px] text-center bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white">
                      Employee Name
                    </th>
                    {daysArray.map((day) => (
                      <th
                        key={day}
                        className={`border-r border-gray-400 text-center min-w-[25px] 
                          ${isSunday(day) ? "bg-gray-200 dark:bg-gray-700" : "bg-gray-100 dark:bg-gray-800"} 
                          text-gray-800 dark:text-white`}
                      >
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td
                        colSpan={daysArray.length + 1}
                        className="text-gray-800 dark:text-gray-200"
                      >
                        No attendance records for this month
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr
                        key={user.userid}
                        className="text-gray-800 dark:text-white"
                      >
                        <td className="border-t border-r border-gray-400 text-center font-medium">
                          {user.name}
                        </td>
                        {daysArray.map((day) => renderCell(user.userid, day))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

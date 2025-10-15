import { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { supabase } from "../../supabase";

interface CalendarProps {
  selectedUser: number | null;
}

interface CalendarProps {
  selectedUser: number | null;
  initialDate?: string; // new optional prop
  baseSalary: number | null;
}


export default function Calendar({ selectedUser, initialDate, baseSalary }: CalendarProps) {
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [attendanceType, setAttendanceType] = useState<string>("pending");
  const [events, setEvents] = useState<any[]>([]);

  // 📦 Fetch all attendance records for the selected user
  useEffect(() => {
    const fetchAttendance = async () => {
      if (!selectedUser) return;

      const { data: {session} } = await supabase.auth.getSession();
      const res = await fetch("https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Attendance-calendar", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token}`
         },
        body: JSON.stringify({ action: "fetch", user_id: selectedUser }),
      });

      const data = await res.json();
      const formatted = (data.attendance || []).map((item: any) => ({
        title: item.atdn_type,
        start: item.signin_dt,
        color:
          item.atdn_type === "Full Day"
            ? "#22c55e"
            : item.atdn_type === "Half Day"
            ? "#facc15"
            : item.atdn_type === "Absent"
            ? "#ef4444"
            : "#9ca3af",
      }));

      setEvents(formatted);
    };

    fetchAttendance();
  }, [selectedUser]);

  // 🗓 Handle date click
  const handleDateClick = async (info: any) => {
    setSelectedDate(info.dateStr);
    setShowModal(true);
    const { data: {session} } = await supabase.auth.getSession();
    // Fetch attendance type for the clicked date
    const res = await fetch("https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Attendance-calendar", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer${session?.access_token}`
      },
      body: JSON.stringify({
        action: "fetch",
        user_id: selectedUser,
      }),
    });

    const data = await res.json();
    const existing = (data.attendance || []).find(
      (att: any) => att.signin_dt.startsWith(info.dateStr)
    );
    setAttendanceType(existing?.atdn_type || "pending");
  };

  // 💾 Update-only attendance
  const handleSave = async () => {
    const { data: {session}} = await supabase.auth.getSession();
    if (!selectedDate || !selectedUser) return;

    const res = await fetch("https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Attendance-calendar", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization : `Bearer ${session?.access_token}`
       },
      body: JSON.stringify({
        action: "update",
        user_id: selectedUser,
        signin_dt: selectedDate,
        atdn_type: attendanceType,
      }),
    });

  const data = await res.json();
  if (!res.ok) {
    console.error("Error updating attendance:", data.error);
    alert(data.error);
    return;
  }

// Helper: extract "YYYY-MM-DD" from datetime
const formatDateOnly = (datetime: string) => datetime.split("T")[0] || datetime.split(" ")[0];

setEvents((prev) => {
  return prev.map((e) =>
    formatDateOnly(e.start) === selectedDate
      ? {
          ...e,
          title: attendanceType,
          color:
            attendanceType === "Full Day"
              ? "#22c55e"
              : attendanceType === "Half Day"
              ? "#facc15"
              : attendanceType === "Absent"
              ? "#ef4444"
              : "#9ca3af",
          backgroundColor:
            attendanceType === "Full Day"
              ? "#22c55e"
              : attendanceType === "Half Day"
              ? "#facc15"
              : attendanceType === "Absent"
              ? "#ef4444"
              : "#9ca3af",
          borderColor:
            attendanceType === "Full Day"
              ? "#22c55e"
              : attendanceType === "Half Day"
              ? "#facc15"
              : attendanceType === "Absent"
              ? "#ef4444"
              : "#9ca3af",
        }
      : e
  );
});



  setShowModal(false);
};

  if (!selectedUser) return null;
  if (!initialDate) return null;
  if (!baseSalary) return null;

  return (
    <div className="p-1">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        height="auto"
        events={events}
        dateClick={handleDateClick}
        initialDate={initialDate}
        eventContent={(eventInfo) => {
          const bgColor = eventInfo.event.backgroundColor || eventInfo.event.extendedProps?.color || "#9ca3af";

          return (
            <div
              className=" font-medium text-md rounded text-white pr-7  py-2 flex"
              style={{ backgroundColor: bgColor }}
            >
            <div className="border rounded w-0.5 bg-white mr-2 ml-3"/> {eventInfo.event.title}
            </div>
          );
        }}
      />
      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0  bg-opacity-30 flex justify-center items-center z-10"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white p-6 rounded-lg w-80 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Attendance for {selectedDate}</h3>

            <div className="space-y-2">
              {["Full Day", "Half Day", "Absent"].map((type) => (
                <label
                  key={type}
                  className={`flex items-center gap-2 px-3 py-1 rounded cursor-pointer
                    ${attendanceType === type ? 
                      type === "Full Day" ? "bg-green-500 text-white" :
                      type === "Half Day" ? "bg-yellow-400 text-white" :
                      type === "Absent" ? "bg-red-500 text-white" : "" 
                    : "bg-gray-100 text-gray-800"}
                  `}
                >
                  <input
                    type="radio"
                    name="attendance"
                    value={type}
                    checked={attendanceType === type}
                    onChange={() => setAttendanceType(type)}
                    className="hidden"
                  />
                  {type}
                </label>
              ))}
            </div>


            <div className="flex justify-end mt-4 gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded bg-gray-200">
                Cancel
              </button>
              <button onClick={handleSave} className="px-4 py-2 rounded bg-indigo-600 text-white">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

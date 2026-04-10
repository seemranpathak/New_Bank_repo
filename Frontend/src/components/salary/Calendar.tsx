import { useState, useEffect, useCallback } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { supabase } from "../../supabase";

interface CalendarProps {
  selectedUser: number | null;
  initialDate?: string; // optional initial date
  baseSalary: number | null;
  onAttendanceChange?:()=>void;
}

interface Event {
  title: string;
  start: string;
  color: string;
}

export default function Calendar({ selectedUser, initialDate, baseSalary, onAttendanceChange}: CalendarProps) {
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [attendanceType, setAttendanceType] = useState<string>("pending");
  const [events, setEvents] = useState<Event[]>([]);

  // 🗓 Fetch attendance for selected user
  const fetchAttendance = useCallback(async () => {
    if (!selectedUser) return;

    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Attendance-calendar",
      {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ action: "fetch", user_id: selectedUser }),
      }
    );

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
  }, [selectedUser]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  // 🗓 Handle date click
  const handleDateClick = useCallback(async (info: any) => {
    if (!selectedUser) return;

    setSelectedDate(info.dateStr);
    setShowModal(true);

    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Attendance-calendar",
      {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ action: "fetch", user_id: selectedUser }),
      }
    );

    const data = await res.json();
    const existing = (data.attendance || []).find(
      (att: any) => att.signin_dt.startsWith(info.dateStr)
    );

    setAttendanceType(existing?.atdn_type || "pending");
  }, [selectedUser]);

  // 💾 Save attendance
  const handleSave = useCallback(async () => {
    if (!selectedUser || !selectedDate) return;

    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Attendance-calendar",
      {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({
          action: "update",
          user_id: selectedUser,
          signin_dt: selectedDate,
          atdn_type: attendanceType,
        }),
      }
    );

    const data = await res.json();
    if (!res.ok) {
      console.error("Error updating attendance:", data.error);
      alert(data.error);
      return;
    }

    const formatDateOnly = (datetime: string) => datetime.split("T")[0] || datetime.split(" ")[0];

    setEvents((prev) =>
      prev.map((e) =>
        formatDateOnly(e.start) === selectedDate
          ? { ...e, title: attendanceType, color: attendanceType === "Full Day" ? "#22c55e" : attendanceType === "Half Day" ? "#facc15" : attendanceType === "Absent" ? "#ef4444" : "#9ca3af" }
          : e
      )
    );
     // ✅ Refresh events for updated date
  await fetchAttendance();

  // ✅ Trigger parent refresh (this was missing)
  if (onAttendanceChange) onAttendanceChange();

    setShowModal(false);
  }, [attendanceType, selectedDate, selectedUser, onAttendanceChange, fetchAttendance]);

  if (!selectedUser || !initialDate || baseSalary === null) return null;

  return (
    <div className="">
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
            <div className="font-medium text-md rounded text-white pr-7 py-2 flex" style={{ backgroundColor: bgColor }}>
              <div className="border rounded w-0.5 card-theme mr-2 ml-3" /> {eventInfo.event.title}
            </div>
          );
        }}
      />

      {showModal && (
        <div
          className="fixed inset-0 bg-opacity-30 flex justify-center items-center z-10"
          onClick={() => setShowModal(false)}
        >
          <div
            className="card-theme p-6 rounded-lg w-80 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Attendance for {selectedDate}</h3>
            <div className="space-y-2">
              {["Full Day", "Half Day", "Absent"].map((type) => (
                <label
                  key={type}
                  className={`flex items-center gap-2 px-3 py-1 rounded cursor-pointer ${
                    attendanceType === type
                      ? type === "Full Day"
                        ? "bg-green-500 text-white"
                        : type === "Half Day"
                        ? "bg-yellow-400 text-white"
                        : type === "Absent"
                        ? "bg-red-500 text-white"
                        : ""
                      : "bg-gray-100 text-gray-800"
                  }`}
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

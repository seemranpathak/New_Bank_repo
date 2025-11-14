import { useState, useEffect } from "react";
import { supabase } from "../../supabase";
import { useParams } from "react-router";
import { FaChevronDown } from "react-icons/fa6";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface Tasks {
  task_id: number;
  task_lead_id: number;
  task_user_id: number;
  task_parent_id: number;
  task_name: string;
  task_desc: string;
  task_created: string;
  task_dt: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Tasks[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const { leadid } = useParams();

  const fetchTask = async () => {
    const { data, error } = await supabase
      .from("Tasks")
      .select(
        "task_id, task_lead_id, task_user_id, task_parent_id, task_name, task_desc, task_created, task_dt"
      )
      .eq("task_lead_id", leadid);

    if (!error && data) setTasks(data);
    else console.error(error);
  };

  const updateTask = async (updateData: Record<string, any>) => {
    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();
      if (sessionError || !session) {
        console.error("Session error:", sessionError);
        return alert("Authentication failed. Please log in again.");
      }

      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Tasks-manager",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify(updateData),
        }
      );

      const data = await res.json();
      if (data.success) {
        alert("Task updated successfully");
        fetchTask();
      } else {
        console.error("Update failed:", data.error);
        alert("Failed to update task");
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Something went wrong");
    }
  };

  const handleSave = async () => {
    if (!selectedTaskId) return alert("No task selected");

    if (selectedAction === "Successful") {
      await updateTask({ task_id: selectedTaskId, task_status: "Successful" });
    } else if (selectedAction === "Forward Next Date") {
      if (!selectedDate) return alert("Please select a date");
      const formattedDate = selectedDate.toISOString();
      await updateTask({ task_id: selectedTaskId, task_dt: formattedDate });
    }

    setOpenModal(false);
    setSelectedTaskId(null);
    setShowDropdown(false);
    setShowCalendar(false);
    setSelectedAction(null);
    setSelectedDate(null);
  };

  useEffect(() => {
    if (leadid) fetchTask();
  }, [leadid]);

  return (
    <div className="h-[100%] w-full border p-8 rounded-3xl shadow">
      <div className="border-b pb-3 mb-6">
        <h5 className="text-3xl font-semibold text-indigo-600">Tasks</h5>
      </div>

      <div className="overflow-hidden rounded-t-3xl">
        <table className="border w-full rounded-3xl mx-auto">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-2">Sr No.</th>
              <th className="px-1">Date & Time</th>
              <th className="px-1">Assigned To</th>
              <th className="px-1">Task Name</th>
              <th className="px-1">Description</th>
              <th className="px-6">Result</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr key={task.task_id} className="text-center even:bg-indigo-50">
                <td className="p-1">{index + 1}</td>
                <td>{new Date(task.task_dt).toLocaleString()}</td>
                <td>{task.task_user_id}</td>
                <td>{task.task_name}</td>
                <td>{task.task_desc}</td>
                <td className="py-2 px-3">
                  <button
                    onClick={() => {
                      setOpenModal(true);
                      setSelectedTaskId(task.task_id);
                    }}
                    className="bg-indigo-600 text-white px-6 py-1 rounded-lg hover:bg-indigo-700"
                  >
                    Result
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {openModal && selectedTaskId && (
  <div className="absolute top-0 left-0 z-[9999] bg-gray-50/70 h-full w-full flex justify-center items-center">
    <div className="w-[30%] bg-white border rounded-xl p-6 shadow-lg">

      {/* ACTION SELECTION (Only shown when calendar is closed) */}
      {!showCalendar && (
        <div className="flex flex-col items-center">
          <button
            onClick={() => setShowDropdown((prev) => !prev)}
            className="w-[40%] border p-2 rounded text-gray-600"
          >
            <div className="flex items-center justify-between">
              <p>{selectedAction || "Select"}</p> <FaChevronDown />
            </div>
          </button>

          {showDropdown && (
            <div className="absolute bg-gray-100 w-[150px] rounded border shadow mt-[90px]">
              <button
                onClick={() => {
                  setSelectedAction("Successful");
                  setShowDropdown(false);
                }}
                className="h-[50%] w-full text-[15px] hover:bg-green-500 hover:text-white rounded-t"
              >
                Successful
              </button>

              <div className="border-b w-[80%] mx-auto border-gray-300" />

              <button
                onClick={() => {
                  setSelectedAction("Forward Next Date");
                  setShowDropdown(false);
                  setShowCalendar(true);
                }}
                className="h-[50%] w-full text-[14.5px] hover:bg-blue-500 hover:text-white rounded-b"
              >
                Forward Next Date
              </button>
            </div>
          )}
        </div>
      )}

      {/* CALENDAR UI */}
      {showCalendar && (
        <div className="flex flex-col items-center gap-4">
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            minDate={new Date()}
            inline
            dateFormat="yyyy-MM-dd"
          />

          <button
            onClick={() => {
              setShowCalendar(false);
              setSelectedAction(null);
              setSelectedDate(null);
            }}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      )}

      {/* UNIVERSAL SAVE BUTTON */}
      <div className="w-full mt-6 flex items-center justify-center">
        <button
          className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}

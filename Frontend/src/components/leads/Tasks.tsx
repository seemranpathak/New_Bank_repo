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
    task_status: string;
  }

  interface Users {
    userid: number;
    usertype: string;
    name: string;
    auth_id: string;
  }

  export default function Tasks() {
    const [tasks, setTasks] = useState<Tasks[]>([]);
    const [selectUser, setSelectUser] = useState<Users[]>([]);
    const [newTaskName, setNewTaskName] = useState("");
    const [selectDt, setSelectDt] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedAction, setSelectedAction] = useState<string | null>(null);
    const [users, setUsers] = useState<Record<number, string>>({});
    const [detailsForm, setDetailsForm] = useState(false);
    const [assignUserId, setAssignUserId] = useState<number | null>(null);
    const [instructions, setInstructions] = useState("");
    const { leadid } = useParams();
    const leadIdNum = Number(leadid);

    const toggleDt = () => setSelectDt(!selectDt);

const fetchTask = async () => {
  const { data, error } = await supabase
    .from("Tasks")
    .select(
      "task_id, task_lead_id, task_user_id, task_parent_id, task_name, task_desc, task_created, task_dt, task_status"
    )
    .eq("task_lead_id", leadIdNum);

  if (!error && data) {
    // Sort tasks by created date descending (newest first)
    const sortedTasks = data.sort(
      (a, b) => new Date(b.task_created).getTime() - new Date(a.task_created).getTime()
    );
    setTasks(sortedTasks);
  }
};


const fetchUsers = async () => {
  if (!leadIdNum) return;

  // 1. Get the lead's group
  const { data: leadRow, error: leadErr } = await supabase
    .from("Leads")
    .select("group_id")
    .eq("leadid", leadIdNum)
    .single();

  if (leadErr || !leadRow?.group_id) {
    console.log("Lead has no group assigned");
    setSelectUser([]);
    return;
  }

  const groupId = leadRow.group_id;

  // 2. Get all members of that group
  const { data: groupMembers, error: gmErr } = await supabase
    .from("Group_Members")
    .select("group_user_id")
    .eq("group_id", groupId);

  if (gmErr || !groupMembers || groupMembers.length === 0) {
    console.log("No users in this group");
    setSelectUser([]);
    return;
  }

  const userIds = groupMembers.map((m) => m.group_user_id);

  // 3. Fetch only these users
  const { data: usersData, error: usersErr } = await supabase
    .from("Users")
    .select("userid, name, usertype, auth_id")
    .in("userid", userIds);

  if (usersErr || !usersData) {
    console.log("Users fetch failed");
    setSelectUser([]);
    return;
  }

  // Build mapping
  const mapped: Record<number, string> = {};
  usersData.forEach((u) => (mapped[Number(u.userid)] = u.name));

  setUsers(mapped);
  setSelectUser(usersData);
};




    const updateTask = async (updateData: Record<string, any>) => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session) return alert("Authentication failed");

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
        if (data.success) fetchTask();
        else alert("Failed to update task");
      } catch (err) {
        console.error("Update error:", err);
      }
    };

    const handleSave = async () => {
      if (!selectedTaskId) return alert("No task selected");

      // SUCCESSFUL FLOW
      if (selectedAction === "Successful") {
        if (!newTaskName || !assignUserId || !instructions || !selectedDate) {
          return alert("All fields required");
        }

        await updateTask({
          type: "SUCCESSFUL",
          parent_task_id: selectedTaskId,
          assign_user_id: assignUserId,
          task_name: newTaskName,
          instructions,
          new_date: selectedDate.toISOString(),
        });
      }

      // FORWARD FLOW
      if (selectedAction === "Forward Next Date") {
        if (!selectedDate) return alert("Please select a date");

        await updateTask({
          type: "FORWARD",
          task_id: selectedTaskId,
          task_dt: selectedDate.toISOString(),
        });
      }

      // RESET MODAL
      setOpenModal(false);
      setSelectedTaskId(null);
      setShowDropdown(false);
      setShowCalendar(false);
      setSelectedAction(null);
      setSelectedDate(null);
      setDetailsForm(false);
      setAssignUserId(null);
      setInstructions("");
      setNewTaskName("");
    };

    useEffect(() => {
      if (leadIdNum) {
        fetchTask();
        fetchUsers();
      }
    }, [leadIdNum]);




    return (
      <div className="h-[100%] w-full border p-8 rounded-3xl shadow">
        <div className="border-b pb-3 mb-6">
          <h5 className="text-3xl font-semibold text-indigo-600">Tasks</h5>
        </div>

        <div className="overflow-hidden rounded-t-3xl">
          <table className="border w-full rounded-3xl mx-auto">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="py-2  w-[10%]">Sr No.</th>
                <th className="w-[20%]">Date & Time</th>
                <th className="w-[20%]">Assigned To</th>
                <th className="w-[10%]">Task Name</th>
                <th className="w-[30%]">Description</th>
                <th className="w-[10%]">Result</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task, index) => (
                <tr key={task.task_id} className="text-center even:bg-indigo-50 ">
                  <td className="p-1 py-3">{index + 1}</td>
                  <td>{new Date(task.task_dt).toLocaleString()}</td>
                  <td>{users[task.task_user_id] || "Unknown"}</td>
                  <td>{task.task_name}</td>
                  <td>{task.task_desc}</td>
                  <td className="py-2 px-3">
                    <button
                      disabled={task.task_status === "Successful"}
                      onClick={() => {
                        if (task.task_status === "Successful") {
                          alert("This task is already marked Successful and cannot be edited.");
                          return;
                        }
                        setOpenModal(true);
                        setSelectedTaskId(task.task_id);
                      }}
                      className={`px-6 py-1  rounded-lg text-white
                        ${task.task_status === "Successful"
                          ? "bg-gray-400 hidden cursor-not-allowed"
                          : "bg-indigo-600  hover:bg-indigo-700"
                        }`}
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
            
            <div className="w-[30%] card-theme border rounded-xl p-6 shadow-lg min-h-[300px] flex flex-col justify-between">
              <div className="flex justify-end">
              <button
              onClick={()=> setOpenModal(false)}
              className="justify-end border  rounded-full w-6 text-gray-500 hover:bg-red-500 hover:text-white"
              >x</button>
              </div>
              {!showCalendar && (
                <div className="flex flex-col">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="w-[40%] border p-2 rounded text-gray-600"
                  >
                    <div className="flex items-center justify-between">
                      <p>{selectedAction || "Select"}</p>
                      <FaChevronDown />
                    </div>
                  </button>

                  {showDropdown && (
                    <div className="absolute bg-gray-100 w-[150px] rounded border shadow mt-11">
                      <button
                        onClick={() => {
                          setSelectedAction("Successful");
                          setDetailsForm(true);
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
                          setDetailsForm(false);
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

              {detailsForm && (
                <div className="space-y-3 mt-7 w-full">
                  <div className="flex space-x-2 items-center">
                    <label className="w-[25%]">New Task</label>
                    <p>:</p>
                    <select
                      className="p-2 ml-2 border w-[50%]"
                      value={newTaskName}
                      onChange={(e) => setNewTaskName(e.target.value)}
                    >
                      <option value="">Select Task</option>
                      <option value="Bill Collection">Bill Collection</option>
                      <option value="Call Client / Call Banker">Call Client / Call Banker</option>
                      <option value="Certified True Copy">Certified True Copy</option>
                      <option value="Change Lead Details">Change Lead Details</option>
                      <option value="Close Lead as Successful">Close Lead as Successful</option>
                      <option value="Close Lead as Unsuccessful">Close Lead as Unsuccessful</option>
                      <option value="Download/Collect Documents">Download/Collect Documents</option>
                      <option value="Internal">Internal</option>
                      <option value="On Hold by Bank">On Hold by Bank</option>
                      <option value="Pending for Calling">Pending for Calling</option>
                      <option value="Pending for Documents">Pending for Documents</option>
                      <option value="Pending for Visit">Pending for Visit</option>
                      <option value="Print Report/Bills">Print Report/Bills</option>
                      <option value="Re-Opened">Re-Opened</option>
                      <option value="Re-Visit">Re-Visit</option>
                      <option value="Report Approve">Report Approve</option>
                      <option value="Report Correction">Report Correction</option>
                      <option value="Report Prepare">Report Prepare</option>
                      <option value="Send Courier">Send Courier</option>
                      <option value="Send Soft Copy">Send Soft Copy</option>
                      <option value="Verify Delivery Reports">Verify Delivery Reports</option>
                      <option value="Visit">Visit</option>
                    </select>
                  </div>

                  <div className="flex space-x-2 items-center">
                    <label className="w-[25%]">Assign To</label>
                    <p>:</p>
                    <select
                      className="p-2 ml-2 border w-[50%]"
                      onChange={(e) => setAssignUserId(Number(e.target.value))}
                    >
                      <option value="">Assign User</option>
                      {selectUser.map((u) => (
                        <option key={u.userid} value={u.userid}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex space-x-2 items-center w-full cursor-pointer">
                    <label className="w-[25%]">Date & Time</label>
                    <p>:</p>
                    <div
                      onClick={toggleDt}
                      className="border p-1 px-3 w-[50%] ml-2"
                    >
                      <p>
                        {selectedDate
                          ? selectedDate.toDateString()
                          : "Select Date"}
                      </p>
                    </div>

                    {selectDt && (
                      <div className="flex flex-col items-center gap-4 absolute card-theme border p-2 rounded right-[25%]">
                        <DatePicker
                          selected={selectedDate}
                          onChange={(d) => {
                            setSelectedDate(d)
                          }}
                          minDate={new Date()}
                            inline
                            dateFormat="yyyy-MM-dd HH:mm"
                            showTimeSelect
                            timeFormat="HH:mm"
                            minTime={new Date(new Date().setHours(9, 0, 0, 0))}   // 9:00 AM
                            maxTime={new Date(new Date().setHours(21, 0, 0, 0))}  // 9:00 PM
                        />
                        <div className="flex space-x-3 ">
                          <button
                            onClick={() => setSelectDt(false)}
                            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                            >
                            Cancel
                          </button>
                          <button
                          onClick={()=>{
                            setSelectDt(false)
                            }}
                          className="bg-indigo-600 px-4 py-2 rounded text-white hover:bg-indigo-700">
                            Select
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-start w-full space-x-2">
                    <label className="w-[25%] pt-2">Instructions</label>
                    <p className="pt-2">:</p>
                    <textarea
                      className="border p-2 w-[50%]  resize-none ml-2"
                      rows={4}
                      placeholder="Type instructions"
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {showCalendar && (
                <div className="flex flex-col items-center gap-4 border rounded p-2 mt-2">
                  <DatePicker
                    selected={selectedDate}
                    onChange={(d) => setSelectedDate(d)}
                    minDate={new Date()}
                    inline
                    dateFormat="yyyy-MM-dd HH:mm"
                    showTimeSelect
                    timeFormat="HH:mm"
                    minTime={new Date(new Date().setHours(9, 0, 0, 0))}   // 9:00 AM
                    maxTime={new Date(new Date().setHours(21, 0, 0, 0))}  // 9:00 PM
                  />

                  {/* <button
                    onClick={() => {
                      setShowCalendar(false);
                      setSelectedDate(null);
                      setSelectedAction(null);
                    }}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button> */}
                  <div className="flex space-x-3 ">
                    <button
                      onClick={() => {
                      setShowCalendar(false);
                      setSelectedDate(null);
                      setSelectedAction(null);
                    }}
                      className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                      >
                      Cancel
                    </button>
                    {/* <button
                    onClick={()=>{
                      setSelectDt(false)
                      }}
                    className="bg-indigo-600 px-4 py-2 rounded text-white hover:bg-indigo-700">
                      Select
                    </button> */}
                  </div>
                </div>
              )}

              <div className="w-full mt-6 flex items-end justify-center">
                <button
                  className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  onClick={()=>{
                    handleSave();
                    setSelectDt(false);
                  }}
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

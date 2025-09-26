import { useEffect, useState } from "react";
import { supabase } from "../../supabase";

export interface Attendance {
  atdnid: number;
  user_id: number;
  signin_dt: string;
  atdn_type: string | null;
  status: string;
  status_dt: string | null;
  Users?: { name: string };
}

export default function UserAttendance() {
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [openModal, setOpenModal] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState<Attendance | null>(null);
  const [newType, setNewType] = useState<string>("");
  const [newStatus, setNewStatus] = useState<string>("");
  const [saving, setSaving] = useState(false);

// When clicking Update
const openUpdateModal = (att: Attendance) => {
  setSelectedAttendance(att);
  setNewStatus(att.status || "");
  setNewType(att.atdn_type || "");
  setOpenModal(true);
};

// Save functionality
const handleSave = async () => {
  if (!selectedAttendance) return;


  setSaving(true);

  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) throw new Error("User not logged in.");

    const body = {
      userid: selectedAttendance.user_id,
      action: "update",
      update_id: selectedAttendance.atdnid,
      new_status: newStatus,
      atdn_type: newType
    };
    console.log("Update Request Body:", body);

    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/User-Attendance",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session.access_token}`
        },
        body: JSON.stringify(body),
      }
    );

    const result = await res.json();

    if (!res.ok) {
      console.error("Update Error:", result.error);
      alert(result.error || "Failed to update attendance.");
    } else {
      alert("Attendance updated successfully!");
      setOpenModal(false);
      fetchAttendance(); // Refresh table
    }
  } catch (err: any) {

    console.error("Save failed:", err);
    alert("Something went wrong while saving.");
  } finally {
    setSaving(false);
  }
};

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !session?.user) {
        setError("User not logged in.");
        setLoading(false);
        return;
      }

      const { data: userData, error: userError } = await supabase
        .from("Users")
        .select("userid, usertype")
        .eq("auth_id", session.user.id)
        .maybeSingle();

      if (userError || !userData) {
        setError("User not found in Users table.");
        setLoading(false);
        return;
      }

      const numericUserId = userData.userid;
      const isAdmin = userData.usertype === "Admin";

      const body: any = { userid: numericUserId };
      if (isAdmin) body.action = "fetch";

      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/User-Attendance",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${session.access_token}`,
          },
          body: JSON.stringify(body),
        }
      );

      const result = await res.json();

      if (!res.ok) {
        console.error("Edge Function Error:", result.error);
        setError(result.error || "Failed to fetch attendance.");
        setAttendance([]);
        return;
      }

      if (result.message) setSuccessMessage(result.message);

      const attendanceData: Attendance[] = Array.isArray(result.attendance)
        ? result.attendance
        : result.attendance
        ? [result.attendance]
        : [];

      setAttendance(attendanceData);
    } catch (err: any) {
      console.error("Fetch failed:", err);
      setError("Something went wrong while fetching attendance.");
      setAttendance([]);
    } finally {
      setLoading(false);
    }
  };


  const closeModal = () => {
    setOpenModal(false);
    setSelectedAttendance(null);
    setNewType("");
    setNewStatus("");
  };

  return (
  <section className="w-full mx-auto h-full p-8 bg-white rounded-2xl shadow-md">
    <h1 className="text-4xl font-bold text-indigo-600 mb-6 pb-6 border-b">Attendance Records</h1>

    {loading ? (
      <p>Loading attendance...</p>
    ) : error ? (
      <p className="text-red-600">{error}</p>
    ) : attendance.length === 0 ? (
      <p>No attendance records found.</p>
    ) : (
      <div className="overflow-x-auto">
        {successMessage && <p className="text-green-600 mb-3">{successMessage}</p>}
        <table className="min-w-full border w-full border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="text-center py-2">Sr No.</th>
              <th className="text-center py-2">Name</th>
              <th className="text-center py-2">Sign-In Date/Time</th>
              <th className="text-center py-2">Type</th>
              <th className="text-center py-2">Status</th>
              <th className="text-center py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((att, index) => (
              <tr key={att.atdnid} className="border-b hover:bg-gray-50">
                <td className="text-center py-2">{index + 1}</td>
                <td className="text-center py-2">{att.Users?.name || "—"}</td>
                <td className="text-center py-2">{att.signin_dt?.slice(0, 19).replace("T", " ") || "—"}</td>
                <td className="text-center py-2">{att.atdn_type || "—"}</td>
                <td className="text-center py-2">{att.status || "—"}</td>
                <td className="text-center py-2">
                  <button
                    onClick={() => openUpdateModal(att)}
                    className={`py-2 px-5 rounded-md text-white ${
                      att.status !== "pending"
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-700"
                    }`}
                    disabled={att.status !== "pending"} // Disable if already updated
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

    {/* Modal */}
    {openModal && selectedAttendance && (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-50">
        <div className="bg-white rounded-lg shadow-lg w-96 p-6">
          <h2 className="text-xl font-semibold mb-4">Update Attendance</h2>
          <p className="mb-2">User: <strong>{selectedAttendance.Users?.name}</strong></p>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Status</label>
            <select
              className="w-full border p-2 rounded-md"
              value={newStatus}
              onChange={(e) => {
                const status = e.target.value;
                setNewStatus(status);

                if (status === "Denied") {
                  setNewType("Absent"); // Auto-set type
                } else if (status === "Approved") {
                  setNewType(""); // Reset type for manual selection
                }
              }}
            >
              <option value="">Select Status</option>
              <option value="Approved">Approved</option>
              <option value="Denied">Denied</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Type</label>
            <select
              className="w-full border p-2 rounded-md"
              value={newType}
              onChange={(e) => setNewType(e.target.value)}
              disabled={newStatus === "Denied"} // Disable if status is Denied
            >
              {newStatus === "Denied" ? (
                <option value="Absent">Absent</option>
              ) : (
                <>
                  <option value="">Select Type</option>
                  <option value="Full Day">Full Day</option>
                  <option value="Half Day">Half Day</option>
                </>
              )}
            </select>
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={closeModal}
              className="bg-gray-300 text-gray-800 py-2 px-4 rounded-md"
            >
              Cancel
            </button>
            <button
              className="py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              onClick={handleSave}
              disabled={saving || selectedAttendance.status !== "pending"} // Prevent saving if already updated
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </div>
    )}
  </section>
);

}

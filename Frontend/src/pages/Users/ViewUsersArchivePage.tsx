import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import toast from "react-hot-toast";

export interface UsersArchive {
  userid: number;
  usertype: string;
  companyname: string;
  companyzone: string | null;
  companybranch: string | null;
  add1: string;
  add2: string;
  state: string;
  city: string;
  pincode: number | null;
  gender: string;
  mobile1: number;
  status: string; // make sure this matches Users.status type
  webaccess: number;
  agreement: number;
  dob: string;
  auth_id: string;
  name: string;
  email: string;
  base_salary: number;
  bank_acc_name: string;
  bank_acc_number: number;
  bank_name: string;
  bank_branch: string;
  bank_ifsc: string;
}

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL!,
  import.meta.env.VITE_SUPABASE_ANON_KEY!
);

export default function UsersArchivePage() {
  const navigate = useNavigate();
  const [archivedUsers, setArchivedUsers] = useState<UsersArchive[]>([]);
  const [openDropDownId, setOpenDropDownId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const handleToggle = (id: number) =>
    setOpenDropDownId(openDropDownId === id ? null : id);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropDownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch archived users directly from Users table
  const fetchArchivedUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("Users")
      .select("*")
      .eq("status", "archived"); // only archived users

    if (error) {
      console.error("Error fetching archived users:", error);
      toast.error("Failed to fetch archived users");
      setArchivedUsers([]);
    } else {
      setArchivedUsers(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchArchivedUsers();
  }, []);

  // Restore user
  const handleRestore = async (user: UsersArchive) => {
    if (!user.userid) return toast.error("User ID missing");

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) throw new Error("Not authenticated");

      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Delete_restore_users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({ userid: user.userid, restore: true }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to restore user");

      toast.success(`${user.name} has been restored!`);
      // Refresh the archived users list
      fetchArchivedUsers();

    } catch (err) {
      console.error("❌ Restore failed:", err);
      toast.error("Failed to restore user.");
    }
  };

  return (
    <section className="min-h-[100vh] p-8 card-theme shadow border rounded-3xl opacity-0 animate-fadeIn">
      <div className="border-b pb-6 mb-6 flex justify-between items-center">
        <h3 className="text-2xl text-indigo-600 font-bold">Users Archive</h3>
      </div>

      <div className="overflow-x-auto min-h-[70vh] rounded-xl">
        {loading ? (
          <p className="text-gray-500">Loading users...</p>
        ) : archivedUsers.length === 0 ? (
          <p className="text-gray-500">No archived users found.</p>
        ) : (
          <table className="min-w-full border border-gray-200 rounded-lg text-[14px]">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="text-center py-2">Sr No.</th>
                <th className="text-left px-10 py-2">Name</th>
                <th className="text-left px-5 py-2">User Type</th>
                <th className="text-left px-5 py-2">Mobile</th>
                <th className="text-left px-5 py-2">Status</th>
                <th className="text-center py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {archivedUsers.map((u, index) => (
                <tr key={u.userid} className="border-b hover:bg-gray-50">
                   <td className="text-center py-2 w-[10%]">{index + 1}.</td>
                    <td className=" py-2 px-10 w-[25%]">{u.name}</td>
                    <td className="text-left px-5 py-2 w-[20%]">{u.usertype}</td>
                    <td className="text-left px-5 py-2 w-[15%]">{u.mobile1}</td>
                    <td className="text-left px-5 py-2 w-[10%] text-red-500">{u.status}</td>
                  <td className="text-center py-2 W-[10%] relative">
                    <button
                      onClick={() => handleToggle(u.userid)}
                      className="text-white bg-indigo-600 w-[100px] rounded py-1 hover:underline"
                    >
                      Actions
                    </button>
                    {openDropDownId === u.userid && (
                      <div
                        ref={dropdownRef}
                        className="mt-2 bg-gray-200 absolute transform translate-x-3 border border-black rounded shadow opacity-0 animate-fadeIn z-10"
                      >
                        <button
                          className="text-gray-700 px-4 py-2 hover:bg-indigo-600 hover:text-white w-full"
                          onClick={() => navigate(`/view-archive-details/${u.userid}`)}
                        >
                          View Details
                        </button>
                        <div className="w-[50px] border border-gray-300 mx-auto my-1"/>
                        <button
                          className="text-green-500 px-4 py-2 hover:bg-green-500 hover:text-white w-full"
                          onClick={() => { handleRestore(u); setOpenDropDownId(null); }}
                        >
                          Restore
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

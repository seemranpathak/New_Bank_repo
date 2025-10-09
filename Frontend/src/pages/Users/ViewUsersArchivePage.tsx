import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";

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
  status: number;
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

  useEffect(() => {
    const fetchArchivedUsers = async () => {
      const { data, error } = await supabase.from("UsersArchive").select("*");
      if (error) console.error("Error fetching archived users:", error);
      else setArchivedUsers(data || []);
    };
    fetchArchivedUsers();
  }, []);

  return (
    <section className="min-h-[100vh] p-8 bg-white shadow border rounded-3xl">
      <div className="border-b pb-6 mb-6 flex justify-between items-center">
        <h3 className="text-4xl text-indigo-600 font-bold">Users Archive</h3>
        <button
          onClick={() => navigate(-1)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Go Back
        </button>
      </div>

      <div className="overflow-x-auto min-h-[70vh]">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="text-center py-2 px-3">Sr No.</th>
              <th className="text-center py-2 px-3">Name</th>
              <th className="text-center py-2 px-3">User Type</th>
              <th className="text-center py-2 px-3">Mobile</th>
              <th className="text-center py-2 px-3">State</th>
              <th className="text-center py-2 px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {archivedUsers.length > 0 ? (
              archivedUsers.map((u, index) => (
                <tr key={u.userid} className="border-b hover:bg-gray-50">
                  <td className="text-center py-2 px-3">{index + 1}</td>
                  <td className="text-center py-2 px-3">{u.name}</td>
                  <td className="text-center py-2 px-3">{u.usertype}</td>
                  <td className="text-center py-2 px-3">{u.mobile1}</td>
                  <td className="text-center py-2 px-3">{u.state}</td>
                  <td className="text-center py-2 px-3">
                    <button
                      onClick={() => navigate(`/view-archive-details/${u.userid}`)}
                      className="text-indigo-600 hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center text-gray-500 py-8 font-medium"
                >
                  No archived users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

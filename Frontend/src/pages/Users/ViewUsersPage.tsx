import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import UserDetailsPage from "../../pages/Users/UserDetailsPage";
import { useUser } from "../../context/UserContext"; // ✅ use context

export interface User {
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
}

export default function ViewUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("");

  const { user, setUser } = useUser(); // ✅ replaces selectedUser state

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        console.error("Error fetching session:", error);
      } else {
        console.log("JWT access token:", session?.access_token);
        console.log("User metadata:", session?.user.user_metadata);
      }
    };

    checkSession();
  }, []);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("Users").select("*");

    if (error) {
      console.error("Error fetching users:", error);
    } else {
      setUsers(data || []);
    }
    setLoading(false);
  };

  const filteredUsers = filter
    ? users.filter((user) => user.usertype === filter)
    : users;

  return (
    <section className="w-full mx-auto h-full">
      {user ? ( // ✅ check context instead of selectedUser
        <UserDetailsPage />
      ) : (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-4 border-b pb-4">
            View Users
          </h2>

          {/* Filter Dropdown */}
          <div className="mb-6">
            <label htmlFor="filter" className="block mb-2 text-gray-700 font-medium">
              Filter by User Type
            </label>
            <select
              value={filter}
              id="filter"
              onChange={(e) => setFilter(e.target.value)}
              className="w-full sm:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            >
              <option value="">All</option>
              {[...new Set(users.map((u) => u.usertype))].map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <p className="text-gray-500">Loading users...</p>
          ) : filteredUsers.length === 0 ? (
            <p className="text-gray-500">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table
                id="ViewUser"
                className="min-w-full border w-[100%] border-gray-200 rounded-lg overflow-hidden"
              >
                <thead className="bg-indigo-600 text-white w-[100%]">
                  <tr>
                    <th className="text-center py-2">Sr No.</th>
                    <th className="text-center py-2">Name</th>
                    <th className="text-center py-2">User Type</th>
                    <th className="text-center py-2">Mobile</th>
                    <th className="text-center py-2">State</th>
                    <th className="text-center py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u, index) => (
                    <tr
                      key={u.userid}
                      className="border-b hover:bg-gray-50 cursor-pointer w-[100%]"
                      onClick={() => setUser(u)} // ✅ use context
                    >
                      <td className="text-center py-2">{index + 1}</td>
                      <td className="text-center py-2">{u.name}</td>
                      <td className="text-center py-2">{u.usertype}</td>
                      <td className="text-center py-2">{u.mobile1}</td>
                      <td className="text-center py-2">{u.state}</td>
                      <td className="text-center py-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setUser(u); // ✅ use context
                          }}
                          className="px-3 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

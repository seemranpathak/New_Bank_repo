import { useEffect, useState } from "react";
import { supabase } from "../../supabase";

interface User {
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
}

export default function ViewUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [filter, setFilter] = useState<string>("");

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

  // Filtered users
  const filteredUsers = filter
    ? users.filter((user) => user.usertype === filter)
    : users;

  return (
    <section className="w-full mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-indigo-600 mb-4 border-b pb-4">
          View Users
        </h2>

        {/* Filter Dropdown */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-700 font-medium">
            Filter by User Type
          </label>
          <select
            value={filter}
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
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <div
                key={user.userid}
                onClick={() => setSelectedUser(user)}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md cursor-pointer transition"
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {user.companyname}
                  </h3>
                  <p className="text-sm text-gray-500">{user.usertype}</p>
                  <p className="mt-1 text-sm text-gray-600">
                    📍 {user.city}, {user.state}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    📞 {user.mobile1}
                  </p>
                </div>
                <div className="mt-3 sm:mt-0">
                  <button className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6 relative">
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>
            <h3 className="text-2xl font-bold text-indigo-600 mb-4">
              {selectedUser.companyname}
            </h3>
            <div className="space-y-2">
              <p><strong>User ID:</strong> {selectedUser.userid}</p>
              <p><strong>User Type:</strong> {selectedUser.usertype}</p>
              <p><strong>Company Zone:</strong> {selectedUser.companyzone || "N/A"}</p>
              <p><strong>Company Branch:</strong> {selectedUser.companybranch || "N/A"}</p>
              <p><strong>Address 1:</strong> {selectedUser.add1}</p>
              <p><strong>Address 2:</strong> {selectedUser.add2}</p>
              <p><strong>State:</strong> {selectedUser.state}</p>
              <p><strong>City:</strong> {selectedUser.city}</p>
              <p><strong>Pincode:</strong> {selectedUser.pincode || "N/A"}</p>
              <p><strong>Gender:</strong> {selectedUser.gender}</p>
              <p><strong>Mobile:</strong> {selectedUser.mobile1}</p>
              <p><strong>Status:</strong> {selectedUser.status}</p>
              <p><strong>Web Access:</strong> {selectedUser.webaccess}</p>
              <p><strong>Agreement:</strong> {selectedUser.agreement}</p>
              <p><strong>DOB:</strong> {new Date(selectedUser.dob).toLocaleDateString()}</p>
              <p><strong>Auth ID:</strong> {selectedUser.auth_id}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

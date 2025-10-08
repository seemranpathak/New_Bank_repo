import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import UserDetailsPage from "../../pages/Users/UserDetailsPage";
import { useSelectedUser } from "../../context/SelectedUserContext";
import AdminWalletTransferCard from "../../components/payments/AdminWalletTransferCard";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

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
  base_salary: number;
  bank_acc_name: string;
  bank_acc_number: number;
  bank_name: string;
  bank_branch: string;
  bank_ifsc: string;
  raw_user_meta_data?: { Archived?: boolean; [key: string]: any };
}

export default function ViewUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("");
  const [openDropdownUserId, setOpenDropdownUserId] = useState<number | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [modalUser, setModalUser] = useState<User | null>(null);
  const { selectedUser, setSelectedUser } = useSelectedUser();
  const { crntUser } = useAuth();

  const handleToggle = (user?: User) => {
    setModalUser(user || null);
    setOpenModal(!openModal);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("Users").select("*");
    if (error) {
      console.error("Error fetching users:", error);
    } else {
      const filtered = (data || [])
        .filter((u) => u.usertype.toLowerCase() !== "admin")
        .map((u) => ({
          ...u,
          usertype: u.usertype as "Admin" | "Lawyer" | "Customer",
        }));
      setUsers(filtered);
    }
    setLoading(false);
  };

  const filteredUsers = filter
    ? users.filter((user) => user.usertype === filter)
    : users;


// Archive user
const handleDelete = async (user: User) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!user.auth_id) throw new Error("User auth_id missing");

    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Delete_restore_users",
      {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ auth_id: user.auth_id, archived: true }), // archive
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to archive user");

    toast.success(`${user.name} has been archived!`);

    // Update the user in state directly
    setUsers((prevUsers) =>
      prevUsers.map((u) =>
        u.auth_id === user.auth_id
          ? { ...u, raw_user_meta_data: data.user.raw_user_meta_data }
          : u
      )
    );

  } catch (err) {
    toast.error("Failed to archive user.");
    console.error(err);
  }
};

// Restore user
const handleRestore = async (user: User) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!user.auth_id) throw new Error("User auth_id missing");

    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Delete_restore_users",
      {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ auth_id: user.auth_id, archived: false }), // restore
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to restore user");

    toast.success(`${user.name} has been restored!`);

    // Update the user in state directly
    setUsers((prevUsers) =>
      prevUsers.map((u) =>
        u.auth_id === user.auth_id
          ? { ...u, raw_user_meta_data: data.user.raw_user_meta_data }
          : u
      )
    );

  } catch (err) {
    toast.error("Failed to restore user.");
    console.error(err);
  }
};



  return (
    <section className="w-full min-h-[100vh] mx-auto rounded-3xl border shadow bg-white">
      {selectedUser ? (
        <UserDetailsPage />
      ) : (
        <div className="p-8 h-full">
          {/* Header & Filter */}
          <div className="flex justify-between mb-6 border-b items-center">
            <h2 className="text-4xl font-bold text-indigo-600 mb-5">View Users</h2>
            <div className="mb-6">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              >
                <option value="">All</option>
                {[...new Set(users.map((u) => u.usertype))].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <p className="text-gray-500">Loading users...</p>
          ) : filteredUsers.length === 0 ? (
            <p className="text-gray-500">No users found.</p>
          ) : (
            <div className="overflow-x-auto min-h-[70vh]">
              <table className="min-w-full border w-full border-gray-200 rounded-lg">
                <thead className="bg-indigo-600 text-white">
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
                      className="border-b hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedUser(u)}
                    >
                      <td className="text-center py-2">{index + 1}</td>
                      <td className="text-center py-2">{u.name}</td>
                      <td className="text-center py-2">{u.usertype}</td>
                      <td className="text-center py-2">{u.mobile1}</td>
                      <td className="text-center py-2">{u.state}</td>
                      <td className="text-center py-2">
                        {["Customer", "Lawyer"].includes(u.usertype) ? (
                          <div className="relative inline-block text-left">
                            <button
                              type="button"
                              className="inline-flex justify-center w-full px-7 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none"
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenDropdownUserId(
                                  openDropdownUserId === u.userid ? null : u.userid
                                );
                              }}
                            >
                              Actions
                            </button>

                            {openDropdownUserId === u.userid && (
                              <div className="origin-top-right absolute right-0 transform -translate-x-[-5px] mt-2 w-30 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                                <div className="py-1">
                                  {crntUser?.usertype === "Admin" && (
                                    <>
                                      <button
                                        className="w-full px-4 py-2 text-gray-700 hover:bg-gray-100 text-center"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setSelectedUser(u);
                                          setOpenDropdownUserId(null);
                                        }}
                                      >
                                        View Details
                                      </button>

                                      <button
                                        className="w-full text-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleToggle(u);
                                          setOpenDropdownUserId(null);
                                        }}
                                      >
                                        Transfer
                                      </button>

                                      {u.raw_user_meta_data?.Archived ? (
                                        <button
                                          className="w-full text-center px-4 py-2 text-green-500 hover:bg-gray-100"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleRestore(u);
                                            setOpenDropdownUserId(null);
                                          }}
                                        >
                                          Restore
                                        </button>
                                      ) : (
                                        <button
                                          className="w-full text-center px-4 py-2 text-red-500 hover:bg-gray-100 disabled:opacity-50"
                                          disabled={loading}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(u);
                                            setOpenDropdownUserId(null);
                                          }}
                                        >
                                          Delete
                                        </button>
                                      )}

                                    </>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUser(u);
                            }}
                            className="px-3 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                          >
                            View Details
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {openModal && modalUser && (
            <AdminWalletTransferCard onClose={() => handleToggle()} targetUser={modalUser} />
          )}
        </div>
      )}
    </section>
  );
}

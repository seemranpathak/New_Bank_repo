import { useEffect, useState, useRef } from "react";
import { supabase } from "../../supabase";
import UserDetailsPage from "../../pages/Users/UserDetailsPage";
import { useSelectedUser } from "../../context/SelectedUserContext";
import AdminWalletTransferCard from "../../components/payments/AdminWalletTransferCard";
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
  status: string;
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
  const [confirmationModal, setComfirmationModal] = useState(false)
  const [deleteUser, setDeleteUser] = useState<User | null>(null);
  const { selectedUser, setSelectedUser } = useSelectedUser();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [currentUserType, setCurrentUserType] = useState<string | null>(null);

useEffect(() => {
  const getUserType = async () => {
    const { data } = await supabase.auth.getUser();
    setCurrentUserType(data?.user?.app_metadata?.usertype || null);
  };
  getUserType();
}, []);

  useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
      setComfirmationModal(false);
      setDeleteUser(null);
    }
  };

  if (confirmationModal) {
    document.addEventListener("mousedown", handleClickOutside);
  } else {
    document.removeEventListener("mousedown", handleClickOutside);
  }

  return () => document.removeEventListener("mousedown", handleClickOutside);
}, [confirmationModal]);


  const handleToggle = (user?: User) => {
    setModalUser(user || null);
    setOpenModal(!openModal);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("Users")
      .select("*")
      .neq("status", "archived"); // Exclude archived users
    if (error) {
      console.error("Error fetching users:", error);
    } else {
      const filtered = (data || [])
        .filter((u) => u.usertype.toLowerCase() !== "admin")
        .map((u) => ({
          ...u,
          usertype: u.usertype as "Admin" | "Lawyer" | "Customer" | "Relationship-Manager",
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
          body: JSON.stringify({ userid: user.userid }), // Archive by default
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to archive user");

      toast.success(`${user.name} has been archived!`);
      setUsers((prev) => prev.filter((u) => u.userid !== user.userid));
    } catch (err) {
      console.error("❌ Archive failed:", err);
      toast.error("Failed to archive user.");
    }
  };

  return (
    <section className="w-full min-h-[100vh] rounded-3xl border shadow bg-white opacity-0 animate-fadeIn">
      {selectedUser ? (
        <UserDetailsPage />
      ) : (
        <div className="p-8 h-full">
          {/* Header & Filter */}
          <div className="flex justify-between mb-6 border-b items-center">
            <h2 className="text-2xl font-bold text-indigo-600 mb-1">View Users</h2>
            <div className="mb-3">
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
            <div className="overflow-x-auto min-h-[70vh] rounded-xl">
              <table className="min-w-full border w-full border-gray-200 rounded-lg text-[15px] ">
                <thead className="bg-indigo-600 text-white">
                  <tr className="">
                    <th className="text-center py-2">Sr No.</th>
                    <th className="text-left px-10 py-2">Name</th>
                    <th className="text-left px-5 py-2">User Type</th>
                    <th className="text-left px-5 py-2">Mobile</th>
                    <th className="text-left px-5 py-2">State</th>
                    <th className="text-left px-5 py-2">Status</th>
                    <th className="text-center py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u, index) => (
                    <tr
                      key={u.userid}
                      className="border-b hover:bg-gray-50 cursor-pointer even:bg-indigo-50 "
                      onClick={() => setSelectedUser(u)}
                    >
                      <td className="text-center py-2 w-[5%]">{index + 1}.</td>
                      <td className=" py-2 px-10 w-[15%]">{u.name}</td>
                      <td className="text-left px-5 py-2 w-[15%]">{u.usertype}</td>
                      <td className="text-left px-5 py-2 w-[10%]">{u.mobile1}</td>
                      <td className="text-left px-5 py-2 w-[10%]">{u.state}</td>
                      <td className="text-left px-5 py-2 w-[5%]">{u.status}</td>
                      <td className="text-center py-2 w-[10%]">
                        <div className=" inline-block text-left">
                          <button
                            type="button"
                            className="inline-flex justify-center w-full px-7 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenDropdownUserId(openDropdownUserId === u.userid ? null : u.userid);
                            }}
                          >
                            Actions
                          </button>

                          {openDropdownUserId === u.userid && (
                            <div className=" absolute mt-2 w-[120px] rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10 opacity-0 animate-fadeIn">
                              <div className="py-1">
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

                                <div className="border w-[50%] mx-auto my-1" />

                                {/* Show Transfer only for Customer or RM */}
                                {["Customer", "Relationship-Manager"].includes(u.usertype) && (
                                  <>
                                    <button
                                      className="w-full px-4 py-2 text-gray-700 hover:bg-gray-100 text-center"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleToggle(u);
                                        setOpenDropdownUserId(null);
                                      }}
                                    >
                                      Transfer
                                    </button>
                                    <div className="border w-[50%] mx-auto my-1" />
                                  </>
                                )}
                                {/* Activate / Deactivate – only for Admin + HOD */}
                                {["admin", "HOD"].includes(currentUserType || "") && (
                                  <>
                                    <button
                                      className="w-full px-4 py-2 text-gray-700 hover:bg-gray-100 text-center"
                                      onClick={async (e) => {
                                        e.stopPropagation();
                                        setOpenDropdownUserId(null);
                                        if (!u.userid) return;

                                        try {
                                          const { data: { session } } = await supabase.auth.getSession();
                                          if (!session?.access_token) throw new Error("Not authenticated");

                                          const res = await fetch(
                                            "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/User-status-manager",
                                            {
                                              method: "POST",
                                              headers: {
                                                "Content-Type": "application/json",
                                                Authorization: `Bearer ${session.access_token}`
                                              },
                                              body: JSON.stringify({ userid: u.userid })
                                            }
                                          );

                                          const data = await res.json();
                                          if (!res.ok) throw new Error(data.error || "Failed to toggle status");

                                          // Update local state so UI updates immediately
                                          setUsers(prev =>
                                            prev.map(user =>
                                              user.userid === u.userid ? { ...user, status: data.status } : user
                                            )
                                          );

                                          toast.success(data.message);
                                        } catch (err) {
                                          console.error("Toggle failed:", err);
                                          toast.error("Failed to toggle status");
                                        }
                                      }}
                                    >
                                      {u.status === "active" ? "Deactivate" : "Activate"}
                                    </button>

                                    <div className="border w-[50%] mx-auto my-1" />
                                  </>
                                )}
                                {/* Delete button only */}
                                <button
                                  className="w-full text-center px-4 py-2 text-red-500 hover:bg-gray-100 disabled:opacity-50"
                                  disabled={loading}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setDeleteUser(u);
                                    // setSelectedUser(u)
                                    // handleDelete(u);
                                    setComfirmationModal(true);
                                    setOpenDropdownUserId(null);
                                  }}
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {confirmationModal && deleteUser && (
                <div className="fixed inset-0  flex items-center justify-center  bg-opacity-50 z-50">
                  <div 
                  ref={modalRef}
                  className="bg-white w-[90%] sm:w-[400px] rounded-2xl shadow-lg p-6 text-center animate-fadeIn border">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800">
                      Are you sure you want to delete this user?
                    </h3>

                    <p className="text-gray-500 mb-6">
                      {"name" in deleteUser
                        ? `${(deleteUser as User).name} `
                        : ""}
                    </p>

                    <div className="flex justify-center gap-4">
                      <button
                        onClick={async () => {
                          await handleDelete(deleteUser);   // ✅ call your delete logic
                          setComfirmationModal(false);        // ✅ close modal
                        }}
                        className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-lg"
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => setComfirmationModal(false)}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-lg"
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              )}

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


  import { useEffect, useState } from "react";
  import { useParams, useNavigate } from "react-router-dom";
  import { FaRegEdit } from "react-icons/fa";
  import { supabase } from "../../supabase";

  interface GroupDetail {
    group_id: number;
    group_name: string;
    createdby_id: number;
    created_dt: string;
    createdby_name?: string;
  }

  interface Member {
    userid: number;
    name: string;
    usertype: string;
  }

  interface RM {
    userid: number;
    name: string;
    email: string;
    companybranch: string;
    status: string;
  }

  export default function GroupDetailPage() {
    const { groupId } = useParams();
    const navigate = useNavigate();
    const [group, setGroup] = useState<GroupDetail | null>(null);
    const [members, setMembers] = useState<Member[]>([]);
    const [editing, setEditing] = useState(false);
    const [newName, setNewName] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [relationshipManagers, setRelationshipManagers] = useState<RM[]>([]);
    const [selectedRMs, setSelectedRMs] = useState<number[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);



    const gid = groupId ? Number(groupId) : null;

    useEffect(() => {
      if (!gid || isNaN(gid)) return;
      fetchGroupDetails(gid);
      fetchGroupMembers(gid);
    }, [gid]);

    // Fetch single group details
    const fetchGroupDetails = async (gid: number) => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session?.access_token) return;

        const res = await fetch(
          "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Groups-handler",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ action: "fetchById", group_id: gid }),
          }
        );
        const data = await res.json();
        if (!res.ok) return console.error("❌ Failed to fetch group:", data);
        setGroup(data.group);
      } catch (err) {
        console.error("🚨 Error fetching group details:", err);
      }
    };

    // Fetch members
    const fetchGroupMembers = async (gid: number) => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session?.access_token) return;

        const res = await fetch(
          "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/RM-fetcher",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({
              action: "fetchByGroup",
              group_id: gid,
            }),
          }
        );

        const data = await res.json();
        if (!res.ok) return console.error("❌ Error fetching members:", data);
        setMembers(data.members || []);
      } catch (err) {
        console.error("❌ Network error while fetching members:", err);
      }
    };

    // Fetch Relationship Managers for modal
    const fetchRelationshipManagers = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session?.access_token) return;

        const res = await fetch(
          "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/RM-fetcher",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ action: "listRMs" }),
          }
        );

        const data = await res.json();
        if (!res.ok) {
          console.error("❌ Error fetching RMs:", data);
          return;
        }

        setRelationshipManagers(data.managers || []);
      } catch (err) {
        console.error("❌ Network error while fetching RMs:", err);
      }
    };

    // Handle multiple selection
    const toggleSelectRM = (userid: number) => {
      setSelectedRMs((prev) =>
        prev.includes(userid) ? prev.filter((id) => id !== userid) : [...prev, userid]
      );
    };

    // Add selected RMs to group
    const handleAddSelected = async () => {
      if (!gid || selectedRMs.length === 0) {
        alert("Select at least one Relationship Manager.");
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.access_token) return;

      try {
        for (const rmId of selectedRMs) {
          await fetch(
            "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Members-manager",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`,
              },
              body: JSON.stringify({
                action: "addMember",
                group_id: gid,
                group_user_id: rmId,
              }),
            }
          );
        }


        setSelectedRMs([]);
        setShowModal(false);
        fetchGroupMembers(gid);
      } catch (err) {
        console.error("❌ Error adding members:", err);
        alert("Failed to add members.");
      }
    };



const handleDeleteSelected = async (userid: number) => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) return;

  try {
    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Members-manager",
      {
        method: "POST", // keep POST unless your EF expects DELETE
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          action: "removeMember",
          group_id: gid,
          group_user_id: userid,
        }),
      }
    );

    if (res.ok) {
      fetchGroupMembers(gid!); // refresh
    } else {
      console.error("❌ Failed to remove member:", await res.json());
    }
  } catch (err) {
    console.error("❌ Error removing member:", err);
    alert("Failed to remove member.");
  }
};


    // Edit group name
    const handleEditClick = () => {
      setEditing(true);
      setNewName(group?.group_name || "");
    };

    // Save updated name
    const handleSaveName = async () => {
      if (!group || !newName.trim()) return;
      const {
        data: { session },
      } = await supabase.auth.getSession();

      try {
        const res = await fetch(
          "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Groups-handler",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session?.access_token}`,
            },
            body: JSON.stringify({
              action: "update",
              group_id: group.group_id,
              group_name: newName.trim(),
            }),
          }
        );
        const result = await res.json();
        if (res.ok) {
          setGroup({ ...group, group_name: newName.trim() });
          setEditing(false);
        } else {
          console.error("❌ Error updating group name:", result);
        }
      } catch (err) {
        console.error("❌ Network error:", err);
      }
    };

    if (!group)
      return (
        <div className="flex justify-center items-center h-screen text-gray-500 text-xl font-semibold">
          Group not found.
        </div>
      );

    const filteredRMs = relationshipManagers.filter((rm) =>
      rm.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <section className="w-full min-h-[100vh] bg-white border shadow rounded-3xl p-8 animate-fadeIn">
        <button
          onClick={() => navigate(-1)}
          className="mb-5 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          ← Back
        </button>

        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <div className="flex space-x-2 items-center">
            {editing ? (
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="border border-indigo-400 rounded-lg px-2 py-1 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  autoFocus
                />
                <button
                  onClick={handleSaveName}
                  className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 transition"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-4xl font-bold text-indigo-600">
                  {group.group_name}
                </h3>
                <button
                  onClick={handleEditClick}
                  className="text-xl text-indigo-600 mt-2 hover:text-indigo-800"
                >
                  <FaRegEdit />
                </button>
              </>
            )}
          </div>

          <button
            onClick={() => {
              setShowModal(true);
              fetchRelationshipManagers();
            }}
            className="bg-green-500 hover:bg-green-600 text-white rounded-lg px-6 py-2"
          >
            Add
          </button>
        </div>

        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border rounded-xl p-4 shadow-sm">
            <h4 className="text-gray-600 font-semibold">Created By</h4>
            <p className="text-lg">{group.createdby_name}</p>
          </div>
          <div className="border rounded-xl p-4 shadow-sm">
            <h4 className="text-gray-600 font-semibold">Created On</h4>
            <p className="text-lg">
              {new Date(group.created_dt).toLocaleString("en-IN", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

        <div className="mb-4 pb-2 border-b width-full">
          <h6 className="text-2xl text-indigo-600 font-semibold">
            Group Members
          </h6>
        </div>

        <div className="border rounded-2xl shadow-sm overflow-hidden">

          {members.length > 0 ? (
            <table className="w-full text-center">
              <thead className="text-lg bg-indigo-600 text-white font-semibold p-3">
                <tr>
                  <th className="p-2">Sr No.</th>
                  <th className="p-2">Name</th>
                  <th className="p-2">Role</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m, i) => (
                  <tr key={m.userid} className="even:bg-indigo-50">
                    <td className="p-2">{i + 1}</td>
                    <td className="p-2">{m.name}</td>
                    <td className="p-2">{m.usertype}</td>
                    <td className="p-2">
                      <button 
                      onClick = {()=>{
                        setSelectedUserId(m.userid);
                        setShowConfirmation(true);
                      }}
                      className="bg-red-500 px-3 py-1 rounded-lg text-white hover:bg-red-600">
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="p-4 text-gray-500 text-center">No members added yet.</p>
          )}
        </div>
        {showConfirmation && (
          <div className="fixed inset-0 bg-white/50 flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-md text-center">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Confirm Removal
              </h2>
              <p className="text-gray-600 mb-6">
                Are you sure you want to remove this member from the group?
              </p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => {
                    if (selectedUserId) handleDeleteSelected(selectedUserId);
                    setShowConfirmation(false);
                    setSelectedUserId(null);
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Yes, Remove
                </button>
                <button
                  onClick={() => {
                    setShowConfirmation(false);
                    setSelectedUserId(null);
                  }}
                  className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}


        {/* === Modal === */}
        {showModal && (
          <div className="fixed bg-gray-50/60  inset-0 flex justify-center items-center ">
            <div className="bg-white w-[30%] max-w-2xl rounded-2xl shadow-lg  border ">
              <div className="bg-indigo-600 p-2 mb-6 rounded-t-2xl">
                <h3 className="text-xl text-center font-bold text-white">
                  Add Member
                </h3>
              </div>
              <div className="px-4">
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-300 rounded-lg w-full px-3 py-1 mb-4 "
                />
              </div>

              <div className="max-h-80 overflow-y-auto border rounded-lg mx-4">
                {filteredRMs.length > 0 ? (
                  filteredRMs.map((rm) => (
                    <label
                      key={rm.userid}
                      className="flex items-center space-x-6   px-3 py-2 border-b hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={selectedRMs.includes(rm.userid)}
                        onChange={() => toggleSelectRM(rm.userid)}
                        className="w-5 h-5 accent-indigo-600"
                      />
                      <div>
                        <p className="font-semibold">{rm.name}</p>
                        <p className="text-sm text-gray-500">
                          {rm.email} • {rm.companybranch}
                        </p>
                      </div>
                    </label>
                  ))
                ) : (
                  <p className="p-4 text-center text-gray-500">
                    No Relationship Managers found.
                  </p>
                )}
              </div>

              <div className="flex justify-center space-x-3 mt-3 mb-4 mx-4">
                <button
                  onClick={() => setShowModal(false)}
                  className=" w-[50%] px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSelected}
                  className=" w-[50%] px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

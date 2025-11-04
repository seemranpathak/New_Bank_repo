import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabase";

interface Groups {
  group_id: number;
  group_name: string;
  createdby_id: number;
  created_dt: string;
  createdby_name?: string;
}

export default function GroupsPage() {
  const [groups, setGroups] = useState<Groups[]>([]);
  const [showDropdown, setShowDropdown] = useState<number | null>(null);
  const [newGroupName, setNewGroupName] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const EDGE_URL =
    "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Groups-handler";

  const handleToggle = (group_id: number) => {
    setShowDropdown(showDropdown === group_id ? null : group_id);
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchGroups = async () => {
    const session = (await supabase.auth.getSession()).data.session;
    if (!session) return console.error("User not logged in");

    try {
      const res = await fetch(EDGE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ action: "fetch" }),
      });

      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setGroups(json.groups || []);
    } catch (err) {
      console.error("❌ Fetch Groups Error:", err);
    }
  };

  const handleDelete = async (group_id: number) => {
    const confirmDelete = window.confirm("Delete this group?");
    if (!confirmDelete) return;

    const session = (await supabase.auth.getSession()).data.session;
    if (!session) return console.error("User not logged in");

    try {
      const res = await fetch(EDGE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ action: "delete", group_id }),
      });

      const json = await res.json();
      if (json.error) throw new Error(json.error);
      await fetchGroups();
    } catch (err) {
      console.error("❌ Delete Group Error:", err);
    }
  };

  const handleAddGroup = async () => {
    if (!newGroupName.trim()) {
      alert("Enter a valid group name");
      return;
    }

    const session = (await supabase.auth.getSession()).data.session;
    if (!session) return console.error("User not logged in");

    try {
      const res = await fetch(EDGE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          action: "insert",
          group_name: newGroupName,
        }),
      });

      const json = await res.json();
      if (json.error) throw new Error(json.error);

      setShowAddModal(false);
      setNewGroupName("");
      await fetchGroups();
    } catch (err) {
      console.error("❌ Add Group Error:", err);
    }
  };

  return (
    <section className="w-full min-h-[100vh] p-8 bg-white border shadow rounded-3xl animate-fadeIn">
      <div className="border-b w-full pb-6 mb-6 flex justify-between items-center">
        <h3 className="text-4xl text-indigo-600 font-bold">Groups</h3>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-green-500 text-white px-3 py-2 rounded-lg"
        >
          Add Group
        </button>
      </div>

      <div>
        <table className="w-full border rounded-t-xl overflow-hidden">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-1">Sr No.</th>
              <th className="p-2">Group Name</th>
              <th className="p-2">Created by</th>
              <th className="p-2">Created at</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {groups.map((group, index) => (
              <tr key={group.group_id} className="even:bg-indigo-50 text-center">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{group.group_name}</td>
                <td className="p-2">{group.createdby_name}</td>
                <td className="p-2">
                  {new Date(group.created_dt).toLocaleString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td className="">
                  <button
                    onClick={() => handleToggle(group.group_id)}
                    className="bg-indigo-600 text-white px-4 py-1 rounded font-semibold"
                  >
                    Actions
                  </button>

                  {showDropdown === group.group_id && (
                    <div
                      ref={dropdownRef}
                      className="absolute bg-gray-50 w-[120px] border mt-2 rounded-lg border-gray-400 animate-fadeIn shadow-md "
                    >
                      <button
                        onClick={() =>
                          navigate(`/group-details/${group.group_id}`)
                        }
                        className="text-blue-500 hover:bg-blue-500 hover:text-white w-full rounded-t-lg p-2"
                      >
                        View
                      </button>
                      <div className="border-b mx-auto w-[60%]" />
                      <button
                        onClick={() => handleDelete(group.group_id)}
                        className="text-red-500 hover:bg-red-500 hover:text-white w-full rounded-b-lg p-2"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Group Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-50/50 flex justify-center items-center z-50 animate-fadeIn ">
          <div className="bg-white rounded-2xl shadow-lg w-[350px] border">
            <div className="bg-indigo-600 rounded-t-2xl p-2">
              <h2 className="text-2xl font-semibold text-white text-center">
                Add Group
              </h2>
            </div>
            <div className="px-6 pt-6 pb-2">
              <input
                type="text"
                placeholder="Enter group name"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                className="border w-full p-2 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="px-6 pb-4">
              <div className="flex justify-center space-x-3">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded-lg"
                  >
                  Cancel
                </button>
                <button
                  onClick={handleAddGroup}
                  className="bg-green-600 text-white px-7 py-2 rounded-lg"
                  >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

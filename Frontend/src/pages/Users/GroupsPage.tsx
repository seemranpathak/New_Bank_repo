import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabase";
import { FaRegEye } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";



interface Groups {
  group_id: number;
  group_name: string;
  createdby_id: number;
  created_dt: string;
  createdby_name?: string;
}

export default function GroupsPage() {
  const [groups, setGroups] = useState<Groups[]>([]);
  const [newGroupName, setNewGroupName] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [useGroupId, setUseGroupId] = useState<number | null>(null);
  const navigate = useNavigate();




  const EDGE_URL =
    "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Groups-handler";


  useEffect(() => {
    fetchGroups();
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
    // const confirmDelete = window.confirm("Delete this group?");
    // if (!confirmDelete) return;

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




  const handleDeleteAllGroupMembers = async (group_id: number) =>{
    const { data : {session} } = await supabase.auth.getSession();

    try {
      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Members-manager",
        {
          method:"POST",
          headers:{
            'Content-Type':"application/json",
            Authorization : `Bearer ${session?.access_token}`
          },
          body: JSON.stringify({
            action: "deleteAllByGroup",
            group_id
          })
        });
        const json = await res.json();
        if (json.error) throw new Error(json.error);
        await fetchGroups();
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <section className="w-full min-h-[100vh] p-8 card-theme border shadow rounded-3xl animate-fadeIn">
      <div className="border-b w-full pb-6 mb-6 flex justify-between items-center">
        <h3 className="text-2xl text-indigo-600 font-bold">Groups</h3>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-green-500 text-white px-3 py-2 rounded-lg text-[15px]"
        >
          Add Group
        </button>
      </div>

      <div>
        <table className="w-full border rounded-t-xl overflow-hidden text-[15px]">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-1 ">Sr No.</th>
              <th className="p-2 text-left px-10">Group Name</th>
              <th className="p-2 text-left px-10">Created by</th>
              <th className="p-2 text-left px-10">Created at</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {groups.map((group, index) => (
              <tr key={group.group_id} className="even:bg-indigo-50 text-center">
                <td className="p-2 w-[10%] ">{index + 1}</td>
                <td className="p-2 w-[25%] text-left px-10">{group.group_name}</td>
                <td className="p-2 w-[25%] text-left px-10">{group.createdby_name}</td>
                <td className="p-2 w-[20%] text-left px-10">
                  {new Date(group.created_dt).toLocaleString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td className="w-[20%]">
                  <div className="space-x-1">
                    <button
                     onClick={()=>navigate(`/group-details/${group.group_id}`)}
                     className="text-blue-500 text-lg p-2 hover:bg-blue-500 hover:text-white rounded-full"
                    >
                      <FaRegEye />
                    </button>
                    <span>/</span>
                    <button
                     onClick={()=>{
                      setUseGroupId(group.group_id)
                      setShowConfirmation(true);
                     }}
                    //  {async () => {
                    //   await handleDeleteAllGroupMembers(group.group_id)
                    //   await handleDelete(group.group_id)
                    // }}
                     className="text-red-500 text-lg p-2 hover:bg-red-500 hover:text-white rounded-full"
                    >
                      <FaTrashCan />
                    </button>
                  </div>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Group Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-50/50 flex justify-center items-center z-50 animate-fadeIn ">
          <div className="card-theme rounded-2xl shadow-lg w-[350px] border">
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

      {showConfirmation && useGroupId !== null && (
          <div className="fixed inset-0 bg-gray-50/50 flex justify-center items-center z-50 animate-fadeIn ">
            <div className="w-[30%] card-theme border rounded-xl shadow">
              <div className="p-6 text-center text-lg">
                <h6 className="text-gray-500">
                  Are you sure you want to delete
                </h6>
                <h6 className="text-gray-500">
                   {groups.find((g) => g.group_id === useGroupId)?.group_name}?
                </h6>
              </div>
              <div className="flex justify-center items-center space-x-7 pb-7">
                <button
                 onClick={async () => {
                  await handleDeleteAllGroupMembers(useGroupId);
                  await handleDelete(useGroupId);
                  setShowConfirmation(false);
                  setUseGroupId(null);
                 }}
                 className="bg-red-500 text-white px-7 py-2 rounded-lg hover:bg-red-600">Yes</button>
                <button
                 onClick={()=>
                  setShowConfirmation(false)
                 }
                 className="bg-gray-400 text-white px-7 py-2 rounded-lg hover:bg-gray-600">No</button>
              </div>
            </div>
          </div>
        )
      }
    </section>
  );
}

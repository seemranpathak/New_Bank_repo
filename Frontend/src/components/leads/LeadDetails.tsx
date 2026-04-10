import { useEffect, useState } from "react";
import { useLeadContext } from "../../context/LeadContext";
import { supabase } from "../../supabase";
import { FaEdit } from "react-icons/fa";




interface Groups {
  group_id: number;
  group_name: string;
}

export default function LeadDetails() {
  const [groups, setGroups] = useState<Groups[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const [selectedGroupName, setSelectedGroupName] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [isLoadingGroup, setIsLoadingGroup] = useState(true);

  const { lead }: any = useLeadContext();
  if (!lead) return <p>Lead not found.</p>;

  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userType, setUserType] = useState<string | null>(null);

  useEffect(() => {
    initUser();
    fetchGroups();
  }, []);

  useEffect(() => {
    if (lead?.leadid) fetchAssignedGroup();
  }, [lead?.leadid]);

  const initUser = async () => {
    try {
      const stored =
        typeof window !== "undefined"
          ? JSON.parse(localStorage.getItem("user") || "null")
          : null;
      if (stored?.usertype) {
        setUserType(stored.usertype);
        setCurrentUser(stored);
        return;
      }

      const { data: userData } = await supabase.auth.getUser();
      const supaUser = userData?.user ?? null;
      if (supaUser) {
        setCurrentUser(supaUser);
        const { data: profile } = await supabase
          .from("Users")
          .select("usertype")
          .eq("email", supaUser.email)
          .maybeSingle();

        if (profile?.usertype) setUserType(profile.usertype);
      }
    } catch (e) {
      console.error("initUser error:", e);
    }
  };

  const fetchAssignedGroup = async () => {
    try {
      setIsLoadingGroup(true);
      if (!lead?.leadid) return;

      const { data: leadData, error: leadError } = await supabase
        .from("Leads")
        .select("group_id")
        .eq("leadid", lead.leadid)
        .single();

      if (leadError || !leadData?.group_id) {
        setSelectedGroupName(null);
        return;
      }

      const groupId = Number(leadData.group_id);
      if (isNaN(groupId)) {
        setSelectedGroupName(null);
        return;
      }

      const { data: groupData, error: groupError } = await supabase
        .from("Groups")
        .select("group_name")
        .eq("group_id", groupId)
        .maybeSingle();

      if (groupError || !groupData?.group_name) {
        setSelectedGroupName(null);
        return;
      }

      setSelectedGroupName(groupData.group_name);
    } catch (err) {
      console.error("fetchAssignedGroup error:", err);
      setSelectedGroupName(null);
    } finally {
      setIsLoadingGroup(false);
    }
  };

  const fetchGroups = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Fetch-user-groups",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.access_token}`,
          },
        }
      );

      const result = await res.json();
      if (!res.ok) {
        console.error("Fetch error:", result.error || "Unknown error");
        return;
      }

      if (result.success && result.groups) {
        setGroups(result.groups);
      }
    } catch (err) {
      console.error("Network or server error:", err);
    }
  };

  const openModalWithPreselect = () => {
    const id =
      groups.find((g) => g.group_name === selectedGroupName)?.group_id ?? null;
    setSelectedGroupId(id);
    setOpenModal(true);
  };

  const assignGroup = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Group-assigner",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.access_token}`,
          },
          body: JSON.stringify({
            leadid: lead.leadid,
            group_id: selectedGroupId,
          }),
        }
      );

      const result = await res.json();
      if (!res.ok) {
        console.error("Fetch error:", result.error || "Unknown error");
        return;
      }

      if (result.success) {
        await fetchAssignedGroup();
        setOpenModal(false);
      } else {
        console.error("Unexpected response:", result);
      }
    } catch (err) {
      console.error("Error assigning group:", err);
    }
  };

  if (!currentUser) return null;

  const canAssign = userType === "Admin" || userType === "HOD";

  return (
    <section className="card-theme rounded-2xl shadow-lg p-8 w-full max-w-full">
      <h2 className="text-2xl font-bold text-indigo-600 mb-6">Lead Details</h2>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Left Column */}
        <div>


          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Created On
            </p>
            <p className="w-[70%] text-center">{lead.createdt}</p>
          </div>

          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Lead Id
            </p>
            <p className="w-[70%] text-center">{lead.leadid}</p>
          </div>

          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Lead Type
            </p>
            <p className="w-[70%] text-center">{lead.leadtype}</p>
          </div>

          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Type of Work
            </p>
            <p className="w-[70%] text-center">{lead.typeofwork || "N/A"}</p>
          </div>

          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Status
            </p>
            <p className="w-[70%] text-center">{lead.leadstatus}</p>
          </div>
                    <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Group
            </p>
            <p className="w-[70%] text-center flex justify-center items-center gap-2">
              {isLoadingGroup ? (
                <span className="text-gray-500 italic">Loading...</span>
              ) : canAssign ? (
                <button
                  className="underline underline-offset-1 hover:text-indigo-600 hover:bg-indigo-100 p-2 rounded-full transition-all duration-150 ease-in-out flex "
                  onClick={openModalWithPreselect}
                >
                  {selectedGroupName || "Assign Group"} <p className="mt-1 ml-1"><FaEdit /></p>
                </button>
              ) : (
                <span className="text-indigo-700 font-semibold">
                  {selectedGroupName || "No group assigned"}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Customer Name
            </p>
            <p className="w-[70%] text-center">{lead.custname}</p>
          </div>
          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Customer Phone
            </p>
            <p className="w-[70%] text-center">{lead.custphone}</p>
          </div>
          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              Email
            </p>
            <p className="w-[70%] text-center">{lead.custemail || "N/A"}</p>
          </div>
          <div className="border border-gray-400 flex items-center">
            <p className="font-semibold border-r w-[30%] text-center p-3">
              PAN
            </p>
            <p className="w-[70%] text-center">{lead.custpan || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {openModal && (
        <div className="fixed bg-gray-50/40 z-50 h-full w-full top-0 left-0 flex justify-center items-center">
          <div className="w-[30%] h-[65%] card-theme border shadow rounded-xl animate-fadeIn">
            <div className="bg-indigo-600 w-full h-[10%] rounded-t-xl flex justify-center items-center">
              <h3 className="text-xl text-white">Select Group</h3>
            </div>
            <div className="h-[80%] w-full p-6">
              <div className="border-t border-x overflow-y-auto">
                {groups.map((group) => (
                  <label
                    key={group.group_id}
                    className="flex items-center space-x-3 border-b py-3 cursor-pointer px-4 font-semibold text-gray-700"
                  >
                    <input
                      type="radio"
                      name="group"
                      value={group.group_id}
                      checked={selectedGroupId === group.group_id}
                      onChange={() => setSelectedGroupId(group.group_id)}
                    />
                    <span>{group.group_name}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="h-[10%] w-full space-x-3 flex justify-center items-center">
              <button
                onClick={assignGroup}
                className="bg-green-500 px-6 py-2 text-white rounded-lg hover:bg-green-600"
              >
                Assign
              </button>
              <button
                onClick={() => setOpenModal(false)}
                className="bg-red-500 px-5 py-2 text-white rounded-lg hover:bg-red-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

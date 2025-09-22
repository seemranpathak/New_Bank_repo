import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import ViewLeadDetails from "../../pages/Leads/ViewLeadDetails";

export interface Lead {
  leadid: number;
  custname: string;
  leadstatus: string;
  createdt: string;
  lead_year?: number;
  lead_month?: string;
  custphone: number;
  custemail: string;
  custpan: string;
  typeofwork: string;
  leadtype: string;
}

export default function ViewLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!session) throw new Error("You must be logged in to view leads.");

      const user = session.user;
      const usertype = user?.app_metadata?.usertype;
      if (!usertype) throw new Error("Usertype not found in metadata.");

      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Leads",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY,
            "Authorization": `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            userid: user.id,
            usertype: usertype,
          }),
        }
      );

      if (!res.ok) throw new Error("Failed to fetch leads");

      const data = await res.json();
      // Only store minimal info needed for table
      const minimalLeads = (data.leads || []).map((l: any) => ({
        leadid: l.leadid,
        custname: l.custname,
        leadstatus: l.leadstatus,
        createdt: l.createdt,
      }));
      setLeads(minimalLeads);
    } catch (err) {
      console.error("Error fetching leads:", err);
      setLeads([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const filteredLeads = filter
    ? leads.filter((lead) => lead.leadstatus === filter)
    : leads;

  return (
    <section className="w-full mx-auto h-[100%]">
      {selectedLeadId ? (
        <ViewLeadDetails
          leadid={selectedLeadId}
          onBack={() => setSelectedLeadId(null)}
        />
      ) : (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-indigo-600 mb-4 border-b pb-4">
            View Leads
          </h2>

          {/* Filter Dropdown */}
          <div className="mb-6">
            <label htmlFor="filterLeadStatus" className="block mb-2 text-gray-700 font-medium">
              Filter by Status
            </label>
            <select
              id="filterLeadStatus"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full sm:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            >
              <option value="">All</option>
              {[...new Set(leads.map((l) => l.leadstatus))].map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <p className="text-gray-500">Loading leads...</p>
          ) : filteredLeads.length === 0 ? (
            <p className="text-gray-500">No leads found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border text-center border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-indigo-600 text-white">
                  <tr>
                    <th className="px-4 py-2 text-center">Lead ID</th>
                    <th className="px-4 py-2">Title</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Created At</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr
                      key={lead.leadid}
                      className="border-b hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedLeadId(lead.leadid)}
                    >
                      <td className="px-4 py-2">{lead.leadid}</td>
                      <td className="px-4 py-2">{lead.custname}</td>
                      <td className="px-4 py-2">{lead.leadstatus}</td>
                      <td className="px-4 py-2">
                        {new Date(lead.createdt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLeadId(lead.leadid);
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

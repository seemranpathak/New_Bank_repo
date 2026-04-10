import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import { useNavigate } from "react-router-dom";

export interface Lead {
  leadid: number;
  userid: string;
  custname: string;
  leadstatus: string;
  createdt: string;
  custphone?: number;
  custemail?: string;
  custpan?: string;
  typeofwork?: string;
  leadtype?: string;
  loantype?: string;
  loanamount?: number;
  legalinfo?: string;
}

export default function ViewLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("");
  const navigate = useNavigate();

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("You must be logged in to view leads.");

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
            userid: session.user.id,
            usertype: session.user.app_metadata.usertype,
          }),
        }
      );

      if (!res.ok) throw new Error("Failed to fetch leads");
      const data = await res.json();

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
    <section className="w-full mx-auto h-[100%] border rounded-3xl shadow">
      <div className="card-theme rounded-3xl shadow-lg p-8">
        <div className="flex justify-between items-center border-b mb-6">
          <h2 className="text-2xl font-bold text-indigo-600 mb-4 w-[70%]">
            View Leads
          </h2>

          {/* Filter Dropdown */}
          <div className="w-[40%] flex justify-end items-center text-[15px]">
            <div className="mb-6">
              {/* <label htmlFor="filterLeadStatus" className="block mb-2 text-gray-700 font-medium text-center">
                
              </label> */}
              <select
                id="filterLeadStatus"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                >
                <option value="">All</option>
                {[...new Set(leads.map((l) => l.leadstatus))].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading leads...</p>
        ) : filteredLeads.length === 0 ? (
          <p className="text-gray-500">No leads found.</p>
        ) : (
          <div className="overflow-x-auto rounded-xl">
            <table className="w-full border border-gray-300 border-seperate text-center rounded-xl text-[15px]">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="px-4 py-2">Sr No.</th>
                  <th className="px-10 py-2 text-left">Created At</th>
                  <th className=" py-2 text-left">Lead ID</th>
                  <th className=" py-2 text-left">Title</th>
                  <th className=" py-2 text-left">Status</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody >
                {filteredLeads.map((lead ,index) => (
                  <tr
                    key={lead.leadid}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="text-center w-[10%] py-2">{++index}</td>
                    <td className="text-left w-[20%] py-2 px-10">{new Date(lead.createdt).toLocaleDateString()}</td>
                    <td className="text-left py-2 w-[10%]">{lead.leadid}</td>
                    <td className="text-left py-2 w-[30%]">{lead.custname}</td>
                    <td className="w-[15%] text-left py-2">{lead.leadstatus}</td>
                    <td className=" py-2">
                      <button
                        onClick={() => navigate(`/view-lead/${lead.leadid}`)}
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
    </section>
  );
}

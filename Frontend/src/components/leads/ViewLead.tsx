import { useEffect, useState } from "react";
import { supabase } from "../../supabase";

interface Lead {
  leadid: number;
  userid: string; // should be uuid, not number
  lawyerid: string | null;
  bankid: string | null;
  handledbyid: string | null;
  createdt: string;
  leadtype: string;
  custname: string;
  custphone: string;
  custemail: string | null;
  custpan: string | null;
  leaddes: string;
  typeofwork: string | null;
  lastupdate: string;
  leadstatus: string;
}

export default function ViewLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filter, setFilter] = useState<string>("");

  const fetchLeads = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("Leads")
      .select("*")
      .order("createdt", { ascending: false });

    console.log("Fetched leads:", data);
    console.log("Fetch error:", error);

    if (error) {
      console.error("Error fetching leads:", error);
    } else {
      setLeads(data || []);
    }
    setLoading(false);
  };

  // ✅ Call on mount
  useEffect(() => {
    fetchLeads();
  }, []);

  const filteredLeads = filter
    ? leads.filter((lead) => lead.leadstatus === filter)
    : leads;

  return (
    <section className="w-full mx-auto">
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
                  <th className="px-4 py-2 ">Title</th>
                  <th className="px-4 py-2 ">Status</th>
                  <th className="px-4 py-2 ">Created At</th>
                  <th className="px-4 py-2 ">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr
                    key={lead.leadid}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelectedLead(lead)}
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
                          setSelectedLead(lead);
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

      {/* Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6 relative">
            <button
              onClick={() => setSelectedLead(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>
            <h3 className="text-2xl font-bold text-indigo-600 mb-4">
              {selectedLead.custname}
            </h3>
            <div className="space-y-2">
              <p><strong>Description:</strong> {selectedLead.leaddes}</p>
              <p><strong>Created At:</strong> {new Date(selectedLead.createdt).toLocaleString()}</p>
              <p><strong>Created By (UserID):</strong> {selectedLead.userid}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

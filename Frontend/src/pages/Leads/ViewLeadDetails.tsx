import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../../supabase";
import { useLeadContext } from "../../context/LeadContext";
import LeadDetails from "../../components/leads/LeadDetails";
import LeadDocuments from "../../components/leads/LeadDocuments";
import LeadsNav from "../../components/leads/LeadsNav";
import Tasks from "../../components/leads/Tasks";
import Communications from "../../components/leads/Communications";
import LegalInfo from "../../components/leads/LegalInfo/LegalInfo";
import Reports from "../../components/leads/Reports";

export default function ViewLeadDetails() {
  const { leadid } = useParams<{ leadid: string }>();
  const navigate = useNavigate();
  const numericLeadId = Number(leadid);

  const { lead, setLead, activeTab, setActiveTab } = useLeadContext();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!numericLeadId) {
      navigate("/view-lead");
      return;
    }

    if (lead && lead.leadid === numericLeadId) {
      setLoading(false);
      return;
    }

    const fetchLeadDetails = async () => {
      setLoading(true);
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) throw new Error("You must be logged in.");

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
              leadid: numericLeadId,
            }),
          }
        );

        if (!res.ok) throw new Error("Failed to fetch lead details");
        const json = await res.json();
        setLead(json.lead || null);
      } catch (err) {
        console.error("Error fetching lead details:", err);
        setLead(null);
      }
      setLoading(false);
    };

    fetchLeadDetails();
  }, [numericLeadId]);

  const handleBack = () => navigate("/view-lead");

  return (
    <section className="min-h-[90vh] w-[100%] text-theme shadow border rounded-3xl p-8 max-w-full overflow-x-hidden">
      {/* Back button */}
      <div className="w-full h-[5%] flex items-center">
        <button onClick={handleBack} className="border py-2 px-3 text-theme bg-gray-300 rounded hover:bg-gray-400 ">
          ← Back
        </button>
      </div>

      {/* Nav */}
      <LeadsNav active={activeTab} setActive={setActiveTab} />

      {/* Content */}
      <div className="w-full h-[80%] mt-5">
        {loading && <p>Loading lead details...</p>}
        {!loading && !lead && <p>Lead not found.</p>}

        {!loading && lead && (
          <>
            {!loading && lead && activeTab === "lead" && <LeadDetails />}
            {!loading && lead && activeTab === "upload" && <LeadDocuments  />}
            {!loading && lead && activeTab === "tasks" && <Tasks  />}
            {!loading && lead && activeTab === "legal" && <LegalInfo  />}
            {!loading && lead && activeTab === "communications" && <Communications  />}
            {!loading && lead && activeTab === "report" && <Reports  />}
          </>
        )}
      </div>
    </section>
  );
}

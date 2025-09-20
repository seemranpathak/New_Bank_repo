import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import { Lead } from "../../components/leads/ViewLead";

import LeadDetails from "../../components/leads/LeadDetails";
import LeadDocuments from "../../components/leads/LeadDocuments";
import LeadsNav from "../../components/leads/LeadsNav";
import Tasks from "../../components/leads/Tasks";
import Communications from "../../components/leads/Communications";
import LegalInfo from "../../components/leads/LegalInfo";

export interface ViewLeadDetailsProps {
  leadid: number;
  onBack: () => void;
}

export default function ViewLeadDetails({ leadid, onBack }: ViewLeadDetailsProps) {
  const [active, setActive] = useState<string>("lead");
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
              leadid, // send only leadid
            }),
          }
        );

        if (!res.ok) throw new Error("Failed to fetch lead details");
        const json = await res.json();

        // Extract the actual lead object from API response
        setLead(json.lead || null);
      } catch (err) {
        console.error("Error fetching lead details:", err);
        setLead(null);
      }
      setLoading(false);
    };

    fetchLeadDetails();
  }, [leadid]);

  return (
    <section className="h-[100%] w-[100%] bg-white shadow-md rounded-xl p-6">
      {/* Back button */}
      <div className="w-full h-[5%] flex items-center">
        <button
          onClick={onBack}
          className="border py-1 px-3 text-red-600"
        >
          ←
        </button>
      </div>

      {/* Nav */}
      <LeadsNav active={active} setActive={setActive} />

      {/* Content */}
      <div className="w-full h-[80%] mt-5">
        {loading && <p>Loading lead details...</p>}
        {!loading && !lead && <p>Lead not found.</p>}

        {!loading && lead && (
          <>
            {active === "lead" && <LeadDetails lead={lead} />}
            {active === "upload" && <LeadDocuments lead={lead} />}
            {active === "tasks" && <Tasks lead={lead} />}
            {active === "legal" && <LegalInfo lead={lead} />}
            {active === "communications" && <Communications lead={lead} />}
          </>
        )}
      </div>
    </section>
  );
}

// File: src/components/leads/Reports.tsx
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { supabase } from "../../supabase";
import { useLeadContext } from "../../context/LeadContext";

export default function Reports() {
  const [loading, setLoading] = useState(false);
  const [dots, setDots] = useState("");
  const { lead } = useLeadContext();

  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setDots((prev) => (prev.length === 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async () => {
    if (!lead?.leadid) {
      toast.error("Lead ID missing — please reopen this lead.");
      return;
    }

    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;
      if (!token) throw new Error("User not authenticated");

      const response = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Report-generation",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            lead_id: lead.leadid,
            report_type: "Title Certificate Report",
          }),
        }
      );

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Error generating report");

      toast.success("Report generation started successfully ✅");
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleGenerate}
      disabled={loading}
      className={`text-white px-4 py-2 text-lg flex items-center justify-center gap-1 rounded-xl ${
        loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
      }`}
    >
      {loading ? <span>Generating{dots}</span> : "Generate"}
    </button>
  );
}

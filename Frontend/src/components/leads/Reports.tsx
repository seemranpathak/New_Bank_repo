import { useState } from "react";

export default function Reports() {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);

    const url = "https://n8n.srv801906.hstgr.cloud/webhook/36a97f43-379b-4ef2-a59d-a35282c6fa2e";
    const username = "plj-n8n-agent";
    const password = "k5euYrS42s$cRqS";

    const payload = {
      leadid: 12,
      customer: "Jignesh Sanglani",
      bank: "Bank of India",
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Basic " + btoa(`${username}:${password}`),
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to send data");
      // alert("Report generated successfully ✅");
    } catch (error) {
      console.error(error);
      // alert("❌ Error generating report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex justify-center items-center">
      <button
        onClick={handleGenerate}
        disabled={loading}
        className={`text-white px-3 py-2 rounded ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
        }`}
      >
        {loading ? "Generating..." : "Generate"}
      </button>
    </div>
  );
}

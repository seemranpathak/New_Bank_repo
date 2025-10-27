import { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast"; // npm install react-hot-toast

export default function Reports() {
  const [disabled, setDisabled] = useState(false);
  const [dots, setDots] = useState("");

  useEffect(() => {
    if (!disabled) return;
    const interval = setInterval(() => {
      setDots((prev) => (prev.length === 3 ? "" : prev + "."));
    }, 500); // animation speed
    return () => clearInterval(interval);
  }, [disabled]);

  const handleGenerate = async () => {
    setDisabled(true);

    const url = "https://n8n.srv801906.hstgr.cloud/webhook/36a97f43-379b-4ef2-a59d-a35282c6fa2e";
    const username = "plj-n8n-agent";
    const password = "k5euYrS42s$cRqS";

    const payload = {
      leadid: 12,
      customer: "Jignesh Sanglani",
      bank: "Bank of India",
    };

    let success = false;
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Basic " + btoa(`${username}:${password}`),
        },
        body: JSON.stringify(payload),
      });
      success = response.ok;
    } catch {
      success = false;
    }

    setTimeout(() => {
      if (success) toast.success("Report generated successfully ✅");
      else toast.error("❌ Error generating report");
      setDisabled(false);
      setDots("");
    }, 5 * 60 * 1000);
  };

  return (
    <div className="w-full h-full flex justify-center items-center">
      <Toaster position="top-center" />
      <button
        onClick={handleGenerate}
        disabled={disabled}
        className={`text-white px-4 py-2 rounded text-lg transition-all flex items-center justify-center gap-1 ${
          disabled ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
        }`}
      >
        {disabled ? (
          <>
            <span>Generating</span>
            <span className="inline-block w-4 text-center">{dots}</span>
          </>
        ) : (
          "Generate"
        )}
      </button>
    </div>
  );
}

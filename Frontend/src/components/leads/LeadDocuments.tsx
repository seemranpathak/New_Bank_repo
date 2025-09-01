import { useState } from "react";
import { Lead } from "./ViewLead";
import { supabase } from "../../supabase";

export interface DocumentProps {
  lead: Lead;
}

export default function LeadDocuments({ lead }: DocumentProps) {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("⚠️ Please select a file first.");
      return;
    }

    // 👇 Upload path: <leadid>/Uploads/<filename>
    const filePath = `2025/aug/${lead.leadid}/uploads/${file.name}`;

    const { error } = await supabase.storage
      .from("documents") // 👈 replace with your bucket name
      .upload(filePath, file);

    if (error) {
      setMessage(`❌ Upload failed: ${error.message}`);
    } else {
      setMessage("✅ File uploaded successfully!");
      setFile(null); // reset selected file
    }
  };

  return (
    <section className="p-4 border rounded-md shadow-md w-96">
      <h3 className="text-lg font-bold mb-2">Upload Documents</h3>

      <div className="mb-2">
        <p className="text-sm text-gray-600">Lead Id:</p>
        <p className="font-mono">{lead.leadid}</p>
      </div>

      <input type="file" onChange={handleFileChange} />

      <button
        onClick={handleUpload}
        className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Upload
      </button>

      {message && <p className="mt-2">{message}</p>}
    </section>
  );
}

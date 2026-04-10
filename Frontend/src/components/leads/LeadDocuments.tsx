import { useState, useEffect } from "react";
import { Lead } from "../../pages/Leads/ViewLead";
import { FaDownload, FaTrashCan } from "react-icons/fa6";
import { supabase } from "../../supabase"; // ✅ Import your Supabase client
import { useLeadContext } from "../../context/LeadContext";
import toast from "react-hot-toast";


export default function LeadDocuments() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [documents, setDocuments] = useState<{ id: string; name: string; path: string }[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [docToDelete, setDocToDelete] = useState<{ id: string; path: string } | null>(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const { lead } = useLeadContext()

  const EDGE_FUNCTION_URL =
    "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Storage-manager";

  // ✅ Always fetch fresh auth header
  const getAuthHeaders = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return {
      Authorization: `Bearer ${session?.access_token}`,
      "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY,
    };
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

    const getLeadYearMonth = (lead: Lead) => {
      const date = new Date(lead.createdt);
      const year = date.getFullYear(); // e.g. 2025
      const monthNames = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
      const month = monthNames[date.getMonth()]; // e.g. "sep"
      
      return { year, month };
    };


  // ✅ Fetch documents on mount
  useEffect(() => {
    if (!lead?.leadid) return;

    const fetchDocs = async () => {
      try {
        const headers = await getAuthHeaders();
        const res = await fetch(`${EDGE_FUNCTION_URL}?leadid=${lead.leadid}`, { method: "GET", headers });
        const data = await res.json();

        if (res.ok) {
          const { year, month } = getLeadYearMonth(lead);
          setDocuments(
            data.map((doc: any, idx: number) => ({
              id: idx.toString(),
              name: doc.name,
              path: `${year}/${month}/${lead.leadid}/uploads/${doc.name}`,
            }))
          );
        } else setMessage(`❌ Fetch failed: ${data.error}`);
      } catch (err: any) {
        setMessage(`❌ Fetch failed: ${err.message}`);
      }
    };

    fetchDocs();
  }, [lead?.leadid]);

  // ✅ Upload file
  // ✅ Upload file with loader
const handleUpload = async () => {
  if (!file) {
    setMessage("⚠️ Please select a file first.");
    return;
  }

  setUploadLoading(true); 
  try {
    const headers = await getAuthHeaders();
    const res = await fetch(
      `${EDGE_FUNCTION_URL}?leadid=${lead?.leadid}&filename=${file.name}`,
      {
        method: "POST",
        headers,
        body: file,
      }
    );
    const data = await res.json();

    if (res.ok) {
      if (lead == null) return "Lead not found";
      const { year, month } = getLeadYearMonth(lead);
      setMessage("✅ File uploaded successfully!");
      setDocuments((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          name: file.name,
          path: `${year}/${month}/${lead?.leadid}/uploads/${file.name}`,
        },
      ]);
      setFile(null);
    } else {
      setMessage(`❌ Upload failed: ${data.error}`);
    }
  } catch (err: any) {
    setMessage(`❌ Upload failed: ${err.message}`);
  } finally {
    setUploadLoading(false); // 🔥 Stop loader after upload completes (success or fail)
  }
};


  // ✅ Download file
  const handleDownload = async (filename: string) => {
    try {
      setLoading(true);
      const headers = await getAuthHeaders();

      const res = await fetch(`${EDGE_FUNCTION_URL}?leadid=${lead?.leadid}&filename=${filename}`, {
        method: "GET",
        headers,
      });

      if (!res.ok) throw new Error("Failed to get signed URL");

      const data = await res.json();
      const fileRes = await fetch(data.signedUrl);
      const blob = await fileRes.blob();

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      toast.error("Download failed");
    } finally {
      setLoading(false);
    }
  };

  // ✅ View file (open in new tab)
  const handleView = async (filename: string) => {
    try {
      setLoading(true);
      const headers = await getAuthHeaders();

      const res = await fetch(`${EDGE_FUNCTION_URL}?leadid=${lead?.leadid}&filename=${filename}`, {
        method: "GET",
        headers,
      });

      if (!res.ok) throw new Error("Failed to get signed URL");

      const data = await res.json();
      window.open(data.signedUrl, "_blank");
    } catch (err) {
      console.error(err);
      toast.error("Failed to view the document.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete file
const handleDelete = async (id: string, path: string) => {
  try {
    setDeleteLoading(true); // ✅ Show loader immediately
    const headers = await getAuthHeaders();
    const filename = path.split("/").pop();

    const res = await fetch(`${EDGE_FUNCTION_URL}?leadid=${lead?.leadid}&filename=${filename}`, {
      method: "DELETE",
      headers,
    });

    await new Promise(r => setTimeout(r, 300)); // ⏳ Force 500ms wait

    const data = await res.json();
    if (res.ok) {
      setDocuments((prev) => prev.filter((doc) => doc.id !== id));
      setMessage("🗑️ File deleted successfully!");
    } else setMessage(`❌ Delete failed: ${data.error}`);
  } catch (err: any) {
    setMessage(`❌ Delete failed: ${err.message}`);
  } finally {
    setDeleteLoading(false); // ✅ Hide loader after delay
  }
};
const handleDeleteConfirmed = async () => {
  if (!docToDelete) return;
  await handleDelete(docToDelete.id, docToDelete.path); // waits for delete
  setShowModal(false);
  setDocToDelete(null);
};


  return (
    <section className="border p-3 rounded-md w-[100%] shadow-md h-[100%]">
      <div className="text-center w-full border-b flex items-center justify-between pt-3 pb-2 px-4">
        <h3 className="text-3xl text-indigo-600 font-bold mb-2">
          Upload Documents
        </h3>

        <div className="space-x-4 flex justify-end w-[50%] flex-wrap">
          <input
            className="border px-3 pt-3 b-1 w-[60%]"
            type="file"
            onChange={handleFileChange}
          />
          <button
            onClick={handleUpload}
            disabled={uploadLoading}
            className={`bg-indigo-600 text-white px-7 font-semibold py-3 rounded flex items-center justify-center gap-2 ${
              uploadLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {uploadLoading ? (
              <>
                <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Uploading...
              </>
            ) : (
              "Upload"
            )}
          </button>
          <div className="w-[100%]">
            {message && <p className="mt-2 text-center">{message}</p>}
          </div>
        </div>
      </div>

      <div className="w-full p-3 mt-5">
        <table className="w-[100%] border border-gray-400 border-solid">
          <thead>
            <tr>
              <th className="w-[15%] p-2">Sr No.</th>
              <th className="w-[60%] border-x border-gray-400 border-solid">
                File Name
              </th>
              <th className="w-[25%]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc, index) => (
              <tr key={doc.id} className="text-center">
                <td className="py-2 border border-gray-400 border-solid">
                  {index + 1}.
                </td>
                <td className="py-2 border border-gray-400 border-solid">
                  <button 
                  className="hover:underline"
                  onClick={()=>{handleView(doc.name)}}>
                    {doc.name}
                  </button>

                </td>
                <td className="py-2 border border-gray-400 border-solid flex justify-center items-center">
                  <button
                    onClick={() => handleDownload(doc.name)}
                    disabled={loading}
                    className="text-blue-500 hover:underline pr-2 flex"
                  >
                    <p className="p-1">
                      <FaDownload />
                    </p>
                    {loading ? "Downloading..." : "Download"}
                  </button>
                  /
                  <button
                    onClick={() => {
                      setDocToDelete({ id: doc.id, path: doc.path });
                      setShowModal(true);
                    }}
                    className="text-red-500 hover:underline pl-1 flex"
                  >
                    <p className="p-1">
                      <FaTrashCan />
                    </p>
                    <p>Delete</p>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && docToDelete && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="card-theme p-6 border border-gray-300 rounded-lg shadow-lg w-[350px] text-center">
            <h2 className="text-lg font-bold mb-4">Delete Confirmation</h2>
            <p className="mb-6">Do you want to delete this file?</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleDeleteConfirmed}
                disabled={deleteLoading}
                className={`bg-red-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2 ${
                  deleteLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {deleteLoading ? (
                  <>
                    <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Deleting...
                  </>
                ) : (
                  "Yes"
                )}
              </button>


              <button
                onClick={() => {
                  setShowModal(false);
                  setDocToDelete(null);
                }}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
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

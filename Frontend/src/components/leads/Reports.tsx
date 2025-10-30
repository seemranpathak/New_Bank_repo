// File: src/components/leads/Reports.tsx
import { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import { FaDownload } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa";
import { toast } from "react-hot-toast";
import GenerateButton from "./GenerateButton";
import { useLeadContext } from "../../context/LeadContext";

interface Report {
  report_id: number;
  lead_id: number;
  createdby_id: number;
  report_status: string;
  report_type: string;
  start_dt: string;
  end_dt: string;
  createdby_name?: string;
  file_name?: string;
}

export default function Reports() {
  const [reports, setReports] = useState<Report[]>([]);
  const { lead } = useLeadContext();

  useEffect(() => {
    if (!lead?.leadid) return;
    fetchReports(lead.leadid);
  }, [lead]);

  const fetchReports = async (leadId: number) => {
    const { data: reportsData, error: reportsError } = await supabase
      .from("Reports")
      .select(
        "report_id, lead_id, createdby_id, report_status, report_type, start_dt, end_dt, file_name"
      )
      .eq("lead_id", leadId) // ✅ Only reports for this lead
      .eq("report_status", "Completed")
      .order("report_id", { ascending: false });

    if (reportsError) return console.error(reportsError);

    const { data: usersData, error: usersError } = await supabase
      .from("Users")
      .select("userid, name");

    if (usersError) return console.error(usersError);

    const merged = reportsData.map((r) => {
      const createdby_name =
        usersData?.find((u) => u.userid === r.createdby_id)?.name || "Unknown";

      const formatDate = (dateString: string) =>
        new Date(dateString).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });

      return {
        ...r,
        createdby_name,
        start_dt: formatDate(r.start_dt),
        end_dt: formatDate(r.end_dt),
      };
    });

    setReports(merged);
  };

  const getLeadYearMonth = async (leadId: number) => {
    const { data, error } = await supabase
      .from("Leads")
      .select("createdt")
      .eq("leadid", leadId)
      .maybeSingle();

    if (error || !data) {
      toast.error("Lead not found");
      console.error(error);
      return null;
    }

    const createdDate = new Date(data.createdt);
    const monthNames = [
      "jan", "feb", "mar", "apr", "may", "jun",
      "jul", "aug", "sep", "oct", "nov", "dec",
    ];

    return {
      year: createdDate.getFullYear(),
      month: monthNames[createdDate.getMonth()],
    };
  };

  const getFilePath = async (leadId: number, fileName: string) => {
    const leadInfo = await getLeadYearMonth(leadId);
    if (!leadInfo) return null;
    return `${leadInfo.year}/${leadInfo.month}/${leadId}/reports/${fileName}`;
  };

  const getSignedUrl = async (filePath: string) => {
    const { data, error } = await supabase.storage
      .from("documents")
      .createSignedUrl(filePath, 60 * 10);

    if (error) {
      toast.error("Error generating signed URL");
      console.error(error);
      return null;
    }
    return data?.signedUrl;
  };

  const handleView = async (leadId: number, fileName: string) => {
    const filePath = await getFilePath(leadId, fileName);
    if (!filePath) return;

    const url = await getSignedUrl(filePath);
    if (url) window.open(url, "_blank");
    else toast.error("File not found in storage");
  };

  const handleDownload = async (leadId: number, fileName: string) => {
    const filePath = await getFilePath(leadId, fileName);
    if (!filePath) return;

    const url = await getSignedUrl(filePath);
    if (!url) return;

    const response = await fetch(url);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="w-full h-full border p-5 rounded-3xl shadow">
      <div className="pb-2 mb-5 border-b flex justify-between items-center">
        <h6 className="text-3xl font-bold text-indigo-600">
          Reports for Lead #{lead?.leadid || "N/A"}
        </h6>
        <GenerateButton />
      </div>

      {reports.length === 0 ? (
        <p className="text-center text-gray-600 mt-5">
          No reports found for this lead.
        </p>
      ) : (
        <div className="mx-auto rounded-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="p-2">Sr No.</th>
                <th className="p-2">Created By</th>
                <th className="p-2">Type</th>
                <th className="p-2">Status</th>
                <th className="p-2">Start</th>
                <th className="p-2">End</th>
                <th className="p-2">File Name</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody className="border">
              {reports.map((report, index) => (
                <tr
                  key={report.report_id}
                  className="text-center even:bg-indigo-50"
                >
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{report.createdby_name}</td>
                  <td className="p-2">{report.report_type}</td>
                  <td className="p-2">{report.report_status}</td>
                  <td className="p-2">{report.start_dt}</td>
                  <td className="p-2">{report.end_dt}</td>
                  <td className="p-2">{report.file_name}</td>
                  <td className="p-2 flex space-x-2 items-center justify-center">
                    <button
                      onClick={() =>
                        report.file_name
                          ? handleView(report.lead_id, report.file_name)
                          : toast.error("File not found")
                      }
                      className="text-blue-600 hover:underline text-xl"
                      title="View Report"
                    >
                      <FaRegEye />
                    </button>
                    <p>/</p>
                    <button
                      onClick={() =>
                        report.file_name
                          ? handleDownload(report.lead_id, report.file_name)
                          : toast.error("File not found")
                      }
                      className="text-green-600 hover:underline text-lg"
                      title="Download Report"
                    >
                      <FaDownload />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

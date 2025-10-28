import { useEffect, useState } from "react"
import { supabase } from "../../supabase"
import { FaDownload } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa";
import GenerateButton from "./GenerateButton"



interface Reports{
  report_id : number,
  lead_id : number,
  createdby_id : number,
  report_status: string,
  report_type: string,
  start_dt: string,
  end_dt: string,
}
export default function Reports() {
  const [reports, setReports] = useState<Reports[]>([])

  useEffect(()=>{
    fetchReports();
  },[])

  const fetchReports = async ()=>{
    const { data, error } = await supabase
    .from("Reports")
    .select(
      "report_id, lead_id, createdby_id, report_status, report_type, start_dt, end_dt"
    );
    if (data && !error) {
      setReports(data);
    }
  }

return (
  <div className="w-full h-full ">
    <div className="pb-2 mb-5 border-b flex justify-between">
      <h6 className="text-3xl font-bold text-indigo-600">Generate Report</h6>
      <GenerateButton/>
    </div>
    <div className=" mx-auto rounded-lg overflow-hidden ">
      <table className="w-full border-collapse">
        <thead className="bg-indigo-600 text-white  w-full">
          <tr className="w-full ">
            <th className="p-2 ">Lead Id</th>
            <th className="p-2 ">Created By</th>
            <th className="p-2 ">Type</th>
            <th className="p-2 ">Status</th>
            <th className="p-2 ">Start</th>
            <th className="p-2 ">End</th>
            <th className="p-2 ">Actions</th>
          </tr>
        </thead>
        <tbody className="border ">
          {reports.map((report) => (
            <tr key={report.report_id} className="text-center even:bg-indigo-50">
              <td className="p-2">{report.lead_id}</td>
              <td className="p-2">{report.createdby_id}</td>
              <td className="p-2">{report.report_type}</td>
              <td className="p-2">{report.report_status}</td>
              <td className="p-2">{report.start_dt}</td>
              <td className="p-2">{report.end_dt}</td>
              <td className="p-2 flex space-x-2 items-center justify-center">
                <button className="text-blue-600 hover:underline text-xl"><FaRegEye /></button>
                <p>/</p>
                <button className="text-green-600 hover:underline text-lg"><FaDownload /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

}


import { useState, useEffect } from "react";
import { supabase } from "../../supabase";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface InactiveProps {
  fileType: "excel" | "pdf" | null;
  trigger: number;
}

interface Banks {
  userid: number;
  usertype: string;
  companyname: string;
  companyzone: string;
  companybranch: string;
  status: string;
}

export default function InactiveBankBranches({ fileType, trigger }: InactiveProps) {
  const [banks, setBanks] = useState<Banks[]>([]);
  const [filteredBanks, setFilteredBanks] = useState<Banks[]>([]);

  const [bankName, setBankName] = useState("");
  const [bankZone, setBankZone] = useState("");
  const [bankBranch, setBankBranch] = useState("");

  const fetchBanks = async () => {
    const { data, error } = await supabase
      .from("Users")
      .select("userid, usertype, companyname, companyzone, companybranch, status")
      .eq("usertype", "Bank")
      .eq("status", "inactive");

    if (data && !error) {
      setBanks(data);
      setFilteredBanks(data);
    } else {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBanks();
  }, []);

  // APPLY FRONTEND FILTER
  useEffect(() => {
    let temp = banks;

    if (bankName) temp = temp.filter((b) => b.companyname === bankName);
    if (bankZone) temp = temp.filter((b) => b.companyzone === bankZone);
    if (bankBranch) temp = temp.filter((b) => b.companybranch === bankBranch);

    setFilteredBanks(temp);
  }, [bankName, bankZone, bankBranch, banks]);

  // ----------------------------
  // EXPORT EXCEL
  // ----------------------------
  const exportExcel = () => {
    const excelData = filteredBanks.map((b) => ({
      "Bank Name": b.companyname,
      "Bank Zone": b.companyzone,
      "Bank Branch": b.companybranch,
      Status: b.status
    }));

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Inactive Banks");

    XLSX.writeFile(wb, "InactiveBankBranches.xlsx");
  };

  // ----------------------------
  // EXPORT PDF
  // ----------------------------
  const exportPdf = () => {
    const doc = new jsPDF();

    autoTable(doc, {
      head: [["Bank Name", "Bank Zone", "Bank Branch", "Status"]],
      body: filteredBanks.map((b) => [
        b.companyname,
        b.companyzone,
        b.companybranch,
        b.status
      ])
    });

    doc.save("InactiveBankBranches.pdf");
  };

  // ----------------------------
  // TRIGGER EXPORT FROM PARENT
  // ----------------------------
  useEffect(() => {
    if (!fileType) return;
    if (filteredBanks.length === 0) return;

    if (fileType === "excel") exportExcel();
    if (fileType === "pdf") exportPdf();
  }, [trigger]);

  return (
    <div className="p-2">
      {/* BANK NAME FILTER */}
      <div className="flex flex-col mb-4">
        <label className="text-lg font-semibold text-indigo-600 mb-1">
          Bank Name:
        </label>

        <select
          className="border p-2 rounded w-[40%]"
          onChange={(e) => setBankName(e.target.value)}
        >
          <option value="">All Banks</option>
          {[...new Set(banks.map((b) => b.companyname))].map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* ZONE FILTER */}
      <div className="flex flex-col mb-4">
        <label className="text-lg font-semibold text-indigo-600 mb-1">
          Zone:
        </label>

        <select
          className="border p-2 rounded w-[40%]"
          onChange={(e) => setBankZone(e.target.value)}
        >
          <option value="">All Zones</option>
          {[...new Set(banks.map((b) => b.companyzone))].map((zone) => (
            <option key={zone} value={zone}>
              {zone}
            </option>
          ))}
        </select>
      </div>

      {/* BRANCH FILTER */}
      <div className="flex flex-col mb-4">
        <label className="text-lg font-semibold text-indigo-600 mb-1">
          Branch:
        </label>

        <select
          className="border p-2 rounded w-[40%]"
          onChange={(e) => setBankBranch(e.target.value)}
        >
          <option value="">All Branches</option>
          {[...new Set(banks.map((b) => b.companybranch))].map((branch) => (
            <option key={branch} value={branch}>
              {branch}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

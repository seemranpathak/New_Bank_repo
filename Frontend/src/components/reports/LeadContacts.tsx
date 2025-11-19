// file: src/components/reports/LeadContacts.tsx
import { useState, useEffect } from "react";
import { supabase } from "../../supabase";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface Leads {
  leadid: number;
  loanamount: number;
  custname: string;
  loantype: string;
  bankid: string;         // uuid string
  createdt: string;
}

interface BankUser {
  userid: string;
  name: string;
}

export default function LeadContacts({
  fileType,
  trigger,
}: {
  fileType: "excel" | "pdf" | null;
  trigger: number;
}) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [fieldType, setFieldType] = useState<"all" | "only-applicant" | null>(
    null
  );

  const [leads, setLeads] = useState<Leads[]>([]);
  const [banks, setBanks] = useState<BankUser[]>([]);
  const [bankMap, setBankMap] = useState<Record<string, string>>({});

  const [showStartCal, setShowStartCal] = useState(false);
  const [showEndCal, setShowEndCal] = useState(false);

  // ---------------- FETCH LEADS ----------------
  const fetchLeads = async () => {
    const { data, error } = await supabase
      .from("Leads")
      .select("leadid, loanamount, custname, loantype, bankid, createdt");

    if (!error && data) setLeads(data);
  };

  // ---------------- FETCH BANK USERS ----------------
  const fetchBanks = async () => {
    const { data, error } = await supabase
      .from("Users")
      .select("userid, name")
      .eq("usertype", "Bank");

    if (!error && data) {
      setBanks(data);
    if (!banks) console.log("There's no bank assigned to the Lead.");

      // Build map for quick lookup
      const map: Record<string, string> = {};
      data.forEach((b) => (map[b.userid] = b.name));
      setBankMap(map);
    }
  };

  useEffect(() => {
    fetchLeads();
    fetchBanks();
  }, []);

  // ---------------- EXPORT FUNCTION ----------------
  const generateReport = () => {
    if (!startDate || !endDate || !fileType || !fieldType) {
      alert("Please select dates, fields and file type.");
      return;
    }

    const start = startDate.getTime();
    const end = endDate.getTime();

    const filtered = leads.filter((l) => {
      const leadTime = new Date(l.createdt).getTime();
      return leadTime >= start && leadTime <= end;
    });

    const rows = filtered.map((l) => ({
      ContactType:
        fieldType === "only-applicant"
          ? "Applicant/Co-Applicant"
          : "All Fields",
      Name: l.custname,
      Phone: "N/A",
      Bank: bankMap[l.bankid] || "Unknown Bank",
      LoanType: l.loantype,
      LoanAmount: l.loanamount,
    }));

    // Excel
    if (fileType === "excel") {
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Leads");
      XLSX.writeFile(wb, "Lead_Report.xlsx");
    }

    // PDF
    if (fileType === "pdf") {
      const pdf = new jsPDF();
      autoTable(pdf, {
        head: [["Contact Type", "Name", "Phone", "Bank", "Loan Type", "Loan Amount"]],
        body: rows.map((r: any) => Object.values(r)),
      });
      pdf.save("Lead_Report.pdf");
    }
  };

  // Trigger export from parent
  useEffect(() => {
    if (trigger > 0) generateReport();
  }, [trigger]);

  return (
    <div>
      <h6 className="text-2xl font-semibold text-indigo-600">
        Select Date Range:
      </h6>

      <div className="w-[50%]">
        <div className="flex justify-between w-full items-center mb-6">
          {/* START DATE */}
          <span className="text-start w-[50%] p-1 flex flex-col relative">
            <label>Start Date:</label>

            <input
              className="border p-2 rounded"
              type="text"
              value={startDate ? startDate.toISOString().split("T")[0] : ""}
              onClick={() => {
                setShowStartCal(true);
                setShowEndCal(false);
              }}
              readOnly
            />

            {showStartCal && (
              <div className="absolute top-[75px] z-50">
                <DatePicker
                  selected={startDate}
                  onChange={(date) => {
                    setStartDate(date);
                    setShowStartCal(false);
                    setEndDate(null);
                  }}
                  inline
                />
              </div>
            )}
          </span>

          {/* END DATE */}
          <span className="text-start w-[50%] p-1 flex flex-col relative">
            <label>End Date:</label>

            <input
              className="border p-2 rounded"
              type="text"
              value={endDate ? endDate.toISOString().split("T")[0] : ""}
              onClick={() => {
                if (!startDate) return;
                setShowEndCal(true);
                setShowStartCal(false);
              }}
              readOnly
            />

            {showEndCal && (
              <div className="absolute top-[75px] z-50">
                <DatePicker
                  selected={endDate}
                  onChange={(date) => {
                    setEndDate(date);
                    setShowEndCal(false);
                  }}
                  minDate={startDate || undefined}
                  inline
                />
              </div>
            )}
          </span>
        </div>

        {/* FIELD TYPE */}
        <label className="text-2xl font-semibold text-indigo-600">
          Fields:
        </label>

        <div className="mt-2 text-lg text-gray-600 space-x-2">
          <input
            id="all-fields"
            type="radio"
            name="fields"
            onChange={() => setFieldType("all")}
          />
          <label htmlFor="all-fields">All Fields</label>
        </div>

        <div className="mt-2 text-lg text-gray-600 space-x-2">
          <input
            id="some-fields"
            type="radio"
            name="fields"
            onChange={() => setFieldType("only-applicant")}
          />
          <label htmlFor="some-fields">Only Applicant & Co-Applicant</label>
        </div>
      </div>
    </div>
  );
}

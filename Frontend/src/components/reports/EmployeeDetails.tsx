import { useState, useEffect } from "react";
import { supabase } from "../../supabase";

import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface Users {
  userid: number;
  name: string;
  usertype: string;
  mobile1: number;
  base_salary: number;
  auth_id: string;
  joining_date: string;
}

export default function EmployeeDetails({
  fileType,
  trigger,
}: {
  fileType: "excel" | "pdf" | null;
  trigger: number;
}) {
  const [users, setUsers] = useState<Users[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  // =====================================================================
  // FETCH USERS THROUGH EDGE FUNCTION (NO SERVICE ROLE KEY)
  // =====================================================================
  const fetchUsers = async () => {
    const token = (await supabase.auth.getSession()).data.session?.access_token;

    if (!token) {
      console.log("No token found.");
      return;
    }

    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Staff-fetcher",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          action: "listStaff", // NEW ACTION for employee report
        }),
      }
    );

    const data = await res.json();

    if (!data?.staff) {
      console.log("Invalid response:", data);
      return;
    }

    setUsers(data.staff);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // =====================================================================
  // CHECKBOX FILTER
  // =====================================================================
  const handleCheckbox = (type: string) => {
    if (type === "All") {
      setSelectedTypes(["HOD", "Field-Officer", "Relationship-Manager"]);
      return;
    }

    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  const filteredUsers =
    selectedTypes.length === 0
      ? users
      : users.filter((u) => selectedTypes.includes(u.usertype));

  // =====================================================================
  // EXPORT REPORT
  // =====================================================================
  const generateReport = () => {
    if (!fileType) return;

    const rows = filteredUsers.map((u) => ({
      EmployeeName: u.name,
      Designation: u.usertype,
      JoiningDate:
        u.joining_date !== "N/A"
          ? new Date(u.joining_date).toLocaleDateString()
          : "N/A",
      ContactNo: u.mobile1,
      SalaryStructure: u.base_salary,
    }));

    if (rows.length === 0) {
      alert("No employees found for export.");
      return;
    }

    if (fileType === "excel") {
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Employees");
      XLSX.writeFile(wb, "Employee_Details.xlsx");
    }

    if (fileType === "pdf") {
      const pdf = new jsPDF();
      autoTable(pdf, {
        head: [
          [
            "Employee Name",
            "Designation",
            "Joining Date",
            "Contact No.",
            "Salary Structure",
          ],
        ],
        body: rows.map((r: any) => Object.values(r)),
      });
      pdf.save("Employee_Details.pdf");
    }
  };

  useEffect(() => {
    if (trigger > 0) generateReport();
  }, [trigger]);

  // =====================================================================
  // UI
  // =====================================================================
  return (
    <div className="space-y-4">
      <h4 className="text-lg text-gray-600 font-semibold">Select User-type:</h4>

      <div>
        <input
          type="checkbox"
          id="All"
          onChange={() => handleCheckbox("All")}
          checked={selectedTypes.length === 3}
        />
        <label htmlFor="All" className="ml-2">All</label>
      </div>

      <div>
        <input
          type="checkbox"
          id="hod"
          onChange={() => handleCheckbox("HOD")}
          checked={selectedTypes.includes("HOD")}
        />
        <label htmlFor="hod" className="ml-2">HOD</label>
      </div>

      <div>
        <input
          type="checkbox"
          id="rm"
          onChange={() => handleCheckbox("Relationship-Manager")}
          checked={selectedTypes.includes("Relationship-Manager")}
        />
        <label htmlFor="rm" className="ml-2">Relationship-Manager</label>
      </div>

      <div>
        <input
          type="checkbox"
          id="fo"
          onChange={() => handleCheckbox("Field-Officer")}
          checked={selectedTypes.includes("Field-Officer")}
        />
        <label htmlFor="fo" className="ml-2">Field-Officer</label>
      </div>
{/* 
      <div className="mt-6">
        <h5 className="font-semibold text-indigo-600 mb-2">
          Filtered Employees:
        </h5>

        {filteredUsers.length === 0 && (
          <p className="text-gray-500">No users found.</p>
        )}

        {filteredUsers.map((u) => (
          <div
            key={u.userid}
            className="border p-2 rounded mb-2 text-sm bg-gray-50"
          >
            <p>Name: {u.name}</p>
            <p>User Type: {u.usertype}</p>
            <p>
              Joining:{" "}
              {u.joining_date !== "N/A"
                ? new Date(u.joining_date).toLocaleDateString()
                : "N/A"}
            </p>
            <p>Mobile: {u.mobile1}</p>
            <p>Salary: {u.base_salary}</p>
          </div>
        ))}
      </div> */}
    </div>
  );
}

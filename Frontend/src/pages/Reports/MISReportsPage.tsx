// file: src/pages/MISReportsPage.tsx
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import LeadContacts from "../../components/reports/LeadContacts";
import BillDetails from "../../components/reports/BillDetails";
import BillDetailsLite from "../../components/reports/BillDetailsLite";
import EmployeeDetails from "../../components/reports/EmployeeDetails";
import InactiveBankBranches from "../../components/reports/InactiveBankBranches";
import TaskReport from "../../components/reports/TaskReport";
import ProfitAndLoss from "../../components/reports/ProfitAndLoss";
import CourierCharges from "../../components/reports/CourierCharges";

export default function MISReportsPage() {
  const tabs = [
    { id: "select", label: "Select File Type" },
    { id: "lead-contacts", label: "Lead Contacts" },
    { id: "bill-details", label: "Bill Details" },
    { id: "bill-details-lite", label: "Bill Details (Lite)" },
    { id: "employee-details", label: "Employee Details" },
    { id: "inactive-bank-branches", label: "Inactive Bank Branches" },
    { id: "task-report", label: "Task Report" },
    { id: "profit-loss", label: "Profit & Loss" },
    { id: "courier-charges", label: "Courier Charges" },
  ];

  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedTab, setSelectedTab] = useState("select");
  const [fileType, setFileType] = useState<"excel" | "pdf" | null>(null);

  return (
    <section className="bg-white shadow border rounded-3xl min-h-[100vh] p-8 overflow-x-hidden relative">
      <div className="pb-6 mb-6 border-b">
        <h3 className="text-4xl text-indigo-600 font-bold">MIS Reports</h3>
      </div>

      <div className="relative w-[50%]">
        <h5 className="text-2xl font-semibold text-indigo-600 mt-4 mb-2">
          Select Reports:
        </h5>

        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="border w-full p-3 rounded flex justify-between items-center text-gray-600"
        >
          <p>{tabs.find((t) => t.id === selectedTab)?.label}</p>
          <p className="text-[11px]" ><FaChevronDown/></p>
          
        </button>

        {showDropdown && (
          <div className="absolute top-full left-0 w-full bg-white z-20 shadow border mt-1 rounded">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedTab(tab.id);
                  setShowDropdown(false);
                }}
                className="w-full text-start p-2 hover:bg-indigo-100"
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10">
        {selectedTab === "lead-contacts" && <LeadContacts />}
        {selectedTab === "bill-details" && <BillDetails />}
        {selectedTab === "bill-details-lite" && <BillDetailsLite />}
        {selectedTab === "employee-details" && <EmployeeDetails />}
        {selectedTab === "inactive-bank-branches" && <InactiveBankBranches />}
        {selectedTab === "task-report" && <TaskReport />}
        {selectedTab === "profit-loss" && <ProfitAndLoss />}
        {selectedTab === "courier-charges" && <CourierCharges />}
      </div>

      <div className="mt-11">
        <label className="text-indigo-600 text-2xl font-semibold" htmlFor="Filetype">
          Select File Type:
        </label>

        <div className="flex items-center space-x-4 mt-3">
          <div className="hover:bg-blue-600 rounded-full hover:text-white px-2">
            <input
              type="radio"
              id="excel"
              name="Filetype"
              value="excel"
              onChange={() => setFileType("excel")}
            />
            <label htmlFor="excel" className="ml-2 text-lg">
              Excel
            </label>
          </div>

          <div className="hover:bg-blue-600 rounded-full hover:text-white px-2">
            <input
              type="radio"
              id="pdf"
              name="Filetype"
              value="pdf"
              onChange={() => setFileType("pdf")}
            />
            <label htmlFor="pdf" className="ml-2 text-lg">
              PDF
            </label>
          </div>
        </div>
      </div>

      <button
        className="bg-green-500 text-white hover:bg-green-600 p-2 px-3 mt-5 rounded"
        onClick={() => {
          console.log("Generate Report:", { tab: selectedTab, fileType });
        }}
      >
        Generate Report
      </button>
    </section>
  );
}

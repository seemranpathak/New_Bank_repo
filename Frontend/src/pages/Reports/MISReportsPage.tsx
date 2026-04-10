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
    { id: "bill-details", label: "Bill Details - - - - - comming soon" },
    { id: "bill-details-lite", label: "Bill Details (Lite) - - - - - comming soon" },
    { id: "employee-details", label: "Employee Details" },
    { id: "inactive-bank-branches", label: "Inactive Bank Branches" },
    { id: "task-report", label: "Task Report - - - - - comming soon" },
    { id: "profit-loss", label: "Profit & Loss - - - - - comming soon" },
    { id: "courier-charges", label: "Courier Charges - - - - - comming soon" },
  ];

  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedTab, setSelectedTab] = useState("select");

  // Global file type for ALL reports
  const [fileType, setFileType] = useState<"excel" | "pdf" | null>(null);

  // Used to TRIGGER child execution
  const [trigger, setTrigger] = useState(0);

  const handleGenerate = () => {
    if (selectedTab === "select") {
      alert("Please select a report first.");
      return;
    }
    if (!fileType) {
      alert("Please select file type.");
      return;
    }

    // Increase trigger → child useEffect runs export
    setTrigger((t) => t + 1);
  };

  return (
    <section className=" card-theme shadow border rounded-3xl min-h-[100vh] p-8 overflow-x-hidden relative">
      <div className="pb-6 mb-6 border-b">
        <h3 className="text-2xl text-indigo-600 font-bold">MIS Reports</h3>
      </div>

      <div className="w-full flex justify-between items-center">
        {/* REPORT SELECTOR */}
        <div className="relative w-[45%] flex">
          <div className="w-full flex items-center">
            <h5 className="text-lg font-semibold text-gray-600 mr-2">
              Select Reports:
            </h5>

            <button
              onClick={() => setShowDropdown((p) => !p)}
              className="border p-3 rounded flex justify-between items-center text-gray-600 w-[70%]"
              >
              <p>{tabs.find((t) => t.id === selectedTab)?.label}</p>
              <p className="text-[11px]">
                <FaChevronDown />
              </p>
            </button>
          </div>

          {showDropdown && (
            <div className="absolute top-full left-0 w-full card-theme z-20 shadow border mt-1 rounded">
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

        {/* FILE TYPE */}
        <div className="w-[15%] flex flex-col justify-center items-center">
          <label className="text-gray-600 text-lg font-semibold">
            Select File Type:
          </label>

          <div className="flex items-center space-x-4 mt-3">
            <div>
              <input
                type="radio"
                id="excel"
                name="Filetype"
                onChange={() => setFileType("excel")}
              />
              <label htmlFor="excel" className="ml-2 text-md">
                Excel
              </label>
            </div>

            <div>
              <input
                type="radio"
                id="pdf"
                name="Filetype"
                onChange={() => setFileType("pdf")}
              />
              <label htmlFor="pdf" className="ml-2 text-md">
                PDF
              </label>
            </div>
          </div>

        </div>
        <div className="w-[30%] flex justify-center">
          <button
            className="bg-green-500 text-white hover:bg-green-600 p-2 px-3  rounded"
            onClick={handleGenerate}
            >
            Generate Report
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mt-10">
        {selectedTab === "lead-contacts" && (
          <LeadContacts fileType={fileType} trigger={trigger} />
        )}

        {selectedTab === "bill-details" && <BillDetails />}
        {selectedTab === "bill-details-lite" && <BillDetailsLite />}
        {selectedTab === "employee-details" && (
          <EmployeeDetails fileType={fileType} trigger={trigger} />
        )}
        {selectedTab === "inactive-bank-branches" && (
          <InactiveBankBranches fileType={fileType} trigger={trigger} />
        )}
        {selectedTab === "task-report" && <TaskReport />}
        {selectedTab === "profit-loss" && <ProfitAndLoss />}
        {selectedTab === "courier-charges" && <CourierCharges />}
      </div>
    </section>
  );
}

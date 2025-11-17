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
  const [selectedTab, setSelectedTab] = useState<string | null>(null);

  const toggleDropdown = () => setShowDropdown(!showDropdown);

  return (
    <section className="bg-white shodow border rounded-3xl min-h-[100vh] p-8 overflow-x-hidden relative">
      <div className="pb-6 mb-6 border-b">
        <h3 className="text-4xl text-indigo-600 font-bold">MIS Reports</h3>
      </div>

      <div>
        <h5 className="text-2xl font-semibold text-indigo-600 mt-4 mb-2">
          Select Reports:
        </h5>

        <button
          onClick={toggleDropdown}
          className="border w-[50%] p-3 rounded flex justify-between items-center text-gray-600 relative"
        >
          <p>{selectedTab ? tabs.find((t) => t.id === selectedTab)?.label : "Select Reports"}</p>
          <p className="text-[11px]">
            <FaChevronDown />
          </p>
        </button>

        {showDropdown && (
          <div
            onClick={() => setShowDropdown(false)}
            className="absolute w-[100%] top-0 bg-white/0 h-[100%] z-10"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white flex w-[47.5%] flex-col shadow border overflow-hidden mt-[215px] text-gray-600"
            >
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
          </div>
        )}
      </div>

      {/* Render different component based on selected tab */}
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
      <button className="bg-green-500 text-white hover:bg-green-600 p-2 px-3 mt-7 rounded ">
        Generate Report
      </button>
    </section>
  );
}

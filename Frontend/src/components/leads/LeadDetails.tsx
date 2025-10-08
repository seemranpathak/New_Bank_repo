import { useLeadContext } from "../../context/LeadContext"

export default function LeadDetails() {
  const { lead } = useLeadContext();
  if (!lead) return <p>Lead not found.</p>; // fallback

  return (
    <section className="bg-white rounded-2xl shadow-lg p-8 w-full">
      <h2 className="text-2xl font-bold text-indigo-600 mb-6">
        Lead Details
      </h2>
      <div className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Left Column */}
          <div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                Created On
              </p>
              <p className="w-[70%] text-center">{lead.createdt}</p>
            </div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                Lead Id
              </p>
              <p className="w-[70%] text-center">{lead.leadid}</p>
            </div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                Lead Type
              </p>
              <p className="w-[70%] text-center">{lead.leadtype}</p>
            </div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                Type of Work
              </p>
              <p className="w-[70%] text-center">{lead.typeofwork || "N/A"}</p>
            </div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                Status
              </p>
              <p className="w-[70%] text-center">{lead.leadstatus}</p>
            </div>

          </div>

          {/* Right Column */}
          <div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                Customer Name
              </p>
              <p className="w-[70%] text-center">{lead.custname}</p>
            </div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                Customer Phone
              </p>
              <p className="w-[70%] text-center">{lead.custphone}</p>
            </div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                Email
              </p>
              <p className="w-[70%] text-center">{lead.custemail || "N/A"}</p>
            </div>
            <div className="border border-gray-400 flex items-center">
              <p className="font-semibold border-r w-[30%] text-center p-3">
                PAN
              </p>
              <p className="w-[70%] text-center">{lead.custpan || "N/A"}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

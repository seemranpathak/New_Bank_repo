import { Lead } from "./ViewLead";

export interface LeadDetailsProps {
  lead: Lead;
}

export default function LeadDetails({ lead }: LeadDetailsProps) {
  return (
    <section className="bg-white rounded-2xl shadow-lg p-8 w-full">

      <h2 className="text-2xl font-bold text-indigo-600 mb-6">
        Lead Details
      </h2>
      <div className=" w-[100%]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="">
            <div className="border border-solid border-gray-400 flex items-center ">
                <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">Lead Id</p>
                <p className="w-[70%] text-center">{lead.leadid}</p>
            </div>
            <div  className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">Customer Type</p>
              <p className="w-[70%] text-center">{lead.custname}</p>
            </div>
            <div className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3"> Customer Phone</p>
              <p className="w-[70%] text-center">{lead.custphone}</p>
            </div>
            <div className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">Email</p>
              <p className="w-[70%] text-center">{lead.custemail || "N/A"}</p>
            </div>
           <div className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">PAN</p>
              <p className="w-[70%] text-center">{lead.custpan || "N/A"}</p>
            </div>
          </div>

          <div>
            <div className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">Type of Work</p>
              <p className="w-[70%] text-center">{lead.typeofwork || "N/A"}</p>
            </div>
            <div className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">Status</p>
              <p className="w-[70%] text-center">{lead.leadstatus}</p>
            </div>
            <div className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">Lead Type</p>
              <p className="w-[70%] text-center">{lead.leadtype}</p>
            </div>
            <div className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">Status</p>
              <p className="w-[70%] text-center">{lead.leadstatus}</p>
            </div>
            <div className="border border-solid border-gray-400 flex items-center ">
              <p className="font-semibold border-r w-[30%] text-center border-solid border-gray-400 h-full p-3">Created On</p>
              <p className="w-[70%] text-center">{lead.createdt}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

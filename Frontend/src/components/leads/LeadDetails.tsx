import { Lead } from "./ViewLead";

export interface LeadDetailsProps {
  lead: Lead;
}

export default function LeadDetails({ lead }: LeadDetailsProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      
      <h2 className="text-2xl font-bold text-indigo-600 mb-6">
        Lead Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <p className="font-semibold">Lead Id:</p>
          <p>{lead.leadid}</p>
        </div>
        <div>
          <p className="font-semibold">Customer Name:</p>
          <p>{lead.custname}</p>
        </div>
        <div>
          <p className="font-semibold"> Customer Phone:</p>
          <p>{lead.custphone}</p>
        </div>
        <div>
          <p className="font-semibold">Email:</p>
          <p>{lead.custemail || "N/A"}</p>
        </div>
        <div>
          <p className="font-semibold">PAN:</p>
          <p>{lead.custpan || "N/A"}</p>
        </div>
        <div>
          <p className="font-semibold">Type of Work:</p>
          <p>{lead.typeofwork || "N/A"}</p>
        </div>
        <div>
          <p className="font-semibold">Status:</p>
          <p>{lead.leadstatus}</p>
        </div>
        <div>
          <p className="font-semibold">Created On:</p>
          <p>{lead.createdt}</p>
        </div>
        <div>
          <p className="font-semibold">Lead Type:</p>
          <p>{lead.leadtype}</p>
        </div>
        <div>
          <p className="font-semibold">Status:</p>
          <p>{lead.leadstatus}</p>
        </div>
        </div>

    </div>
  );
}

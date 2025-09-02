import { Lead } from "../../components/leads/ViewLead";
import { useState } from "react"
import LeadDetails from "../../components/leads/LeadDetails"
import LeadDocuments from "../../components/leads/LeadDocuments"
import LeadsNav from "../../components/leads/LeadsNav"
import Tasks from "../../components/leads/Tasks";
import Communications from "../../components/leads/Communications";
import LegalInfo from "../../components/leads/LegalInfo";

export interface ViewLeadDetailsProps {
    lead:Lead;
    onBack:()=>void
}

export default function ViewLeadDetails({lead, onBack}: ViewLeadDetailsProps) {
    const [active, setActive] = useState<string>("lead")
  return (
    <section className="h-[100%] w-[100%] bg-white shadow-md rounded-xl p-6">
        <div className="w-[100%] h-[5%] flex  items-center">
            <button
             onClick={onBack}
             className="border py-1 px-3 text-red-600 ">
                ←
            </button>
        </div>
        <LeadsNav active={active} setActive={setActive}/>
        <div className="w-[100%] h-[80%] mt-5">
            {active === "lead" && <LeadDetails lead={lead}/>}
            {active === "upload" && <LeadDocuments lead={lead} />}
            {active === "tasks" && <Tasks lead={lead} />}
            {active === "legal" && <LegalInfo lead={lead} />}
            {active === "communications" && <Communications lead={lead} />}
        </div>
    </section>
  )
}


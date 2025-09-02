import { Lead } from "../../components/leads/ViewLead";
import { useState } from "react"
import LeadDetails from "../../components/leads/LeadDetails"
import LeadDocuments from "../../components/leads/LeadDocuments"
import LeadsNav from "./LeadsNav"

interface ViewLeadDetailsProps {
    lead:Lead;
}

export default function ViewLeadDetails({lead}: ViewLeadDetailsProps) {
    const [active, setActive] = useState<string>("lead")
  return (
    <section className="h-[100%] w-[100%] bg-white shadow-md rounded-xl p-6">
        <LeadsNav active={active} setActive={setActive}/>
        <div>
            {active === "lead" && <LeadDetails lead={lead}/>}
            {active === "upload" && <LeadDocuments lead={lead} />}
            {/* {active === "lead" && <LeadDetails/>} */}
        </div>
    </section>
  )
}


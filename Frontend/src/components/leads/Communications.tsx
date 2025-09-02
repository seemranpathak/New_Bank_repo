import { Lead } from "./ViewLead"

export interface CommunicationsProps{
    lead:Lead;
}

export default function Communications({lead}:CommunicationsProps) {
  return (
        <div className="h-[100%] w-full">
            <p>Lead-Id: {lead.leadid}</p>
        <div className='flex justify-center items-center h-[95%] w-full'>
            <h3 className="text-3xl font-semibold">Communications</h3>
        </div>
    </div>
  )
}


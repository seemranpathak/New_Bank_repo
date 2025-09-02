import {Lead} from "./ViewLead";

export interface LegalProps{
    lead:Lead;
}

export default function LegalInfo({ lead }: LegalProps) {
  return (
        <div className="h-[100%] w-full">
            <p>Lead-Id: {lead.leadid}</p>
        <div className='flex justify-center items-center h-[95%] w-full'>
            <h3 className="text-3xl font-semibold">Legal-Info</h3>
        </div>
    </div>
  )
}


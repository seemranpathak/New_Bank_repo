import { Lead } from "./ViewLead";

export interface TasksProps{
    lead:Lead;
}

export default function Tasks({lead}: TasksProps) {
  return (
    <div className="h-[100%] w-full">
            <p>Lead-Id: {lead.leadid}</p>
        <div className='flex justify-center items-center h-[95%] w-full'>
            <h3 className="text-3xl font-semibold">Tasks</h3>
        </div>
    </div>
  )
}

import { useLeadContext } from "../../context/LeadContext";

export default function Communications() {
    const { lead } = useLeadContext()
  return (
        <div className="h-[100%] w-full">
            <p>Lead-Id: {lead?.leadid}</p>
        <div className='flex justify-center items-center h-[95%] w-full'>
            <h3 className="text-3xl font-semibold">Communications</h3>
        </div>
    </div>
  )
}


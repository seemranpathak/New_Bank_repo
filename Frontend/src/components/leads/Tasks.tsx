import { useLeadContext } from "../../context/LeadContext";


export default function Tasks(){
  const { lead } = useLeadContext()
  return (
    <div className="h-[100%] w-full">
            <p>Lead-Id: {lead?.leadid}</p>
        <div className='flex justify-center items-center h-[95%] w-full'>
            <h3 className="text-3xl font-semibold">Tasks</h3>
        </div>
    </div>
  )
}

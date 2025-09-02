export interface LeadNavProps{
    active: string;
    setActive : React.Dispatch<React.SetStateAction<string>>;
}

export default function LeadsNav({ active, setActive }: LeadNavProps) {

  return (
            <nav className="w-[100%] h-[50px]  flex justify-around mt-[15px]">
            <button
             onClick={()=>setActive('lead')}
             className={`border w-[20%] hover:bg-blue-500 hover:text-white hover:underline text-[17px] ${
                active === 'lead' ? "bg-blue-500 text-white underline": "bg-white text-black"
            }`}
            >
             Lead Details
            </button>
            <button
             onClick={()=>setActive('upload')}
             className={`border w-[20%] hover:bg-blue-500 hover:text-white hover:underline text-[17px] ${
                active === 'upload' ? "bg-blue-500 text-white underline": "bg-white text-black"
            }`}
            >
             Upload Documents
            </button>
            <button
             onClick={()=>setActive('tasks')}
             className={`border w-[20%] hover:bg-blue-500 hover:text-white hover:underline text-[17px] ${
                active === 'tasks' ? "bg-blue-500 text-white underline": "bg-white text-black"
            }`}
            >
             Tasks
            </button>
            <button
             onClick={()=>setActive('legal')}
             className={`border w-[20%] hover:bg-blue-500 hover:text-white hover:underline text-[17px] ${
                active === 'legal' ? "bg-blue-500 text-white underline": "bg-white text-black"
            }`}
            >
             Legal Info
            </button>
            <button
             onClick={()=>setActive('communications')}
             className={`border w-[20%] hover:bg-blue-500 hover:text-white hover:underline text-[17px] ${
                active === 'communication' ? "bg-blue-500 text-white underline": "bg-white text-black"
            }`}
            >
             Communications
            </button> 
        </nav>
  )
}


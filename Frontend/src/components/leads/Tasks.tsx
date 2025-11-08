import { useParams } from "react-router";



export default function Tasks(){
  const { leadid } = useParams();

  return (
    <div className="h-[100%] w-full">
            <p>Lead-Id: {leadid}</p>
        <div className='flex justify-center items-center h-[95%] w-full'>
            <h3 className="text-3xl font-semibold">Tasks</h3>
        </div>
    </div>
  )
}

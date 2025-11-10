import { useState, useEffect } from "react";
import { supabase } from '../../supabase';
import { useParams } from "react-router";
import { FaChevronDown } from "react-icons/fa6";


interface Tasks{
  task_id: number;
  task_lead_id: number;
  task_user_id: number;
  task_parent_id: number;
  task_name: string;
  task_desc: string;
  task_created: string;
  task_dt: string;
}
export default function Tasks(){
  const [tasks, setTasks] = useState<Tasks[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const { leadid } = useParams();



  const fetchTask = async () => {

    const { data, error} = await supabase
    .from("Tasks")
    .select("task_id, task_lead_id, task_user_id, task_parent_id, task_name, task_desc, task_created, task_dt")
    .eq("task_lead_id", leadid);

    if (!error && data) setTasks(data);
    else console.log(error);
  }

  useEffect(()=>{
    if (leadid) fetchTask();
  },[leadid])

  return (
    <div className="h-[100%] w-full border p-8 rounded-3xl shadow">
      <div className="border-b pb-3 mb-6">
        <h5 className=" text-3xl font-semibold text-indigo-600">
          Tasks
        </h5>
      </div>
      <div className="overflow-hidden rounded-t-3xl">
        <table className="border w-full rounded-3xl mx-auto">
          <thead className="bg-indigo-600 text-white ">
            <tr className="">
              <th className="p-2">Sr No.</th>
              <th className="px-1">Date & Time</th>
              <th className="px-1">Assigned To</th>
              <th className="px-1">Task Name</th>
              <th className="px-1">Description</th>
              <th className="px-6">Result</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index)=>
              <tr className="text-center even:bg-indigo-50">
                <td className="p-1">{++index}</td>
                <td>{task.task_dt}</td>
                <td>{task.task_user_id}</td>
                <td>{task.task_name}</td>
                <td>{task.task_desc}</td>
                <td className="py-2 px-3">
                  <button
                   onClick={()=>{
                    setOpenModal(true)
                    setSelectedTaskId(task.task_id)
                   }}
                   className="bg-indigo-600 text-white px-6 py-1 rounded-lg hover:bg-indigo-700">
                    Result
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {openModal && selectedTaskId && (
        <div className="absolute top-0 left-0 z-999999999 bg-gray-50/50 h-[100%] w-[100%] flex justify-center items-center">
          <div className="w-[30%] h-[40%] bg-white border rounded-xl">
            <div className="w-[100%] h-[80%] flex justify-center items-center">
              <button
               onClick={()=>{
                setShowDropdown(true);
               }}
               className="w-[30%] border p-1 rounded text-gray-600">
                <div className="flex items-center justify-between">
                  <p>Select</p> <p className="text-sm"><FaChevronDown /></p>
                </div>
              </button>
            {showDropdown &&
              <div className="absolute bg-gray-100 w-[10%] h-[10%] mt-35 rounded border shadow">
                <button
                 className="h-[50%] w-full text-[15px] hover:bg-green-500 hover:text-white rounded-t"
                >
                  Successfull
                </button>
                <div className="border-b w-[40%] mx-auto border-gray-300"/>
                <button
                 className="h-[50%] w-full text-[14.5px] hover:bg-blue-500 hover:text-white rounded-b"
                >
                  Forward Next Date
                </button>
              </div>
            }
            </div>
            <div className=" w-full h-[20%] flex items-center justify-center">
              <button
               className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
               onClick={()=>{
                 setOpenModal(false)
                 setSelectedTaskId(null);
                 }}
                >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

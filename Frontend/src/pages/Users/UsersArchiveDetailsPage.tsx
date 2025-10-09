import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import type { UsersArchive } from "./ViewUsersArchivePage";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL!,
  import.meta.env.VITE_SUPABASE_ANON_KEY!
);

export default function UsersArchiveDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<UsersArchive | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabase
        .from("UsersArchive")
        .select("*")
        .eq("userid", id)
        .single();
      if (error) console.error("Error fetching user details:", error);
      else setUser(data);
    };
    if (id) fetchUser();
  }, [id]);

  if (!user) {
    return (
      <section className="min-h-[100vh] p-8 bg-white shadow border rounded-3xl">
        <div className="border-b pb-6 mb-6 flex justify-between items-center">
          <h3 className="text-4xl text-indigo-600 font-bold">User Details</h3>
          <button
            onClick={() => navigate(-1)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Go Back
          </button>
        </div>
        <p className="text-center text-gray-500 mt-10">Loading user details...</p>
      </section>
    );
  }

  return (
    <section className="p-8 bg-white border shadow rounded-3xl opacity-0 animate-fadeIn">
      <div className="flex justify-between">
        <h3 className="text-4xl font-bold text-indigo-600">User Details</h3>
        <button
          onClick={() => navigate(-1)}
          className="text-white bg-indigo-600 px-2 rounded" 
          >
          Go Back
        </button>
      </div>

      <div className="border-b w-full mt-6 mb-8 border-solid border-gray-300" />

      <div className="space-y-2 flex justify-between">
        <div className="flex flex-col w-[49%]">
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">User-Id</p>
            <p className="w-[70%] text-center">{user.userid}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">User-Type</p>
            <p className="w-[70%] text-center">{user.usertype}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Company Name</p>
            <p className="w-[70%] text-center">{user.companyname}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Company Zone</p>
            <p className="w-[70%] text-center">{user.companyzone}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Company Branch</p>
            <p className="w-[70%] text-center">{user.companybranch}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Address 1</p>
            <p className="w-[70%] text-center">{user.add1}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Address 2</p>
            <p className="w-[70%] text-center">{user.add2}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">State</p>
            <p className="w-[70%] text-center">{user.state}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">City</p>
            <p className="w-[70%] text-center">{user.city}</p>
          </div>
        </div>

        <div className="flex flex-col w-[49%]">
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Pincode</p>
            <p className="w-[70%] text-center">{user.pincode}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Gender</p>
            <p className="w-[70%] text-center">{user.gender}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Mobile</p>
            <p className="w-[70%] text-center">{user.mobile1}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Status</p>
            <p className="w-[70%] text-center">{user.status}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Web Access</p>
            <p className="w-[70%] text-center">{user.webaccess}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Agreement</p>
            <p className="w-[70%] text-center">{user.agreement}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">DOB</p>
            <p className="w-[70%] text-center">{user.dob}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Name</p>
            <p className="w-[70%] text-center">{user.name}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Email</p>
            <p className="w-[70%] text-center">{user.email}</p>
          </div>
        </div> 
      </div>
    </section>
  );
}

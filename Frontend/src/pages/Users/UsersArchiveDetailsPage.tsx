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
    <section className="min-h-[100vh] p-8 bg-white shadow border rounded-3xl">
      <div className="border-b pb-6 mb-6 flex justify-between items-center">
        <h3 className="text-4xl text-indigo-600 font-bold">
          {user.name}'s Details
        </h3>
        <button
          onClick={() => navigate(-1)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Go Back
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
        <div>
          <p><strong>User Type:</strong> {user.usertype}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Mobile:</strong> {user.mobile1}</p>
          <p><strong>Gender:</strong> {user.gender}</p>
          <p><strong>Date of Birth:</strong> {user.dob}</p>
        </div>
        <div>
          <p><strong>State:</strong> {user.state}</p>
          <p><strong>City:</strong> {user.city}</p>
          <p><strong>Address 1:</strong> {user.add1}</p>
          <p><strong>Address 2:</strong> {user.add2}</p>
          <p><strong>Pincode:</strong> {user.pincode}</p>
        </div>
      </div>

      <div className="mt-8">
        <h4 className="text-xl font-semibold text-indigo-600 mb-4">Bank Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <p><strong>Account Name:</strong> {user.bank_acc_name}</p>
          <p><strong>Account Number:</strong> {user.bank_acc_number}</p>
          <p><strong>Bank Name:</strong> {user.bank_name}</p>
          <p><strong>Branch:</strong> {user.bank_branch}</p>
          <p><strong>IFSC Code:</strong> {user.bank_ifsc}</p>
        </div>
      </div>
    </section>
  );
}

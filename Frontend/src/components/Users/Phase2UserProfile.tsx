import { useEffect, useState } from "react";
import { supabase } from "../../supabase";

interface Phase2Props {
  authId: string;
  onComplete: () => void; // callback from parent to reset to phase 1
}

interface UserData {
  userid: number;
  usertype: string;
  companyname: string | null;
  companyzone: string | null;
  companybranch: string | null;
  add1: string;
  add2: string;
  state: string;
  city: string;
  pincode: number | null;
  gender: string;
  mobile1: number;
  status: number;
  webaccess: number;
  agreement: number;
  dob: string;
  auth_id: string;
}

const Phase2UserProfile = ({ authId, onComplete }: Phase2Props) => {
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchUser = async () => {
      // Retry fetching up to 5 times in case the Users row is not created yet
      for (let i = 0; i < 5; i++) {
        const { data, error } = await supabase
          .from<UserData>("Users")
          .select("*")
          .eq("auth_id", authId)
          .single();

        if (data) {
          if (!cancelled) setUserData(data);
          return;
        }

        if (error && error.code !== "PGRST116") {
          console.error("Error fetching user:", error.message);
        }

        await new Promise((resolve) => setTimeout(resolve, 500)); // wait 0.5s before retry
      }
    };

    fetchUser();
    return () => {
      cancelled = true;
    };
  }, [authId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (!userData) return;
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData) return;

    const { error } = await supabase
      .from("Users")
      .update({
        usertype: userData.usertype,
        companyname: userData.companyname,
        companyzone: userData.companyzone,
        companybranch: userData.companybranch,
        add1: userData.add1,
        add2: userData.add2,
        state: userData.state,
        city: userData.city,
        pincode: userData.pincode,
        gender: userData.gender,
        mobile1: userData.mobile1,
        status: userData.status,
        webaccess: userData.webaccess,
        agreement: userData.agreement,
        dob: userData.dob,
      })
      .eq("auth_id", authId);

    if (error) {
      alert("Failed to update user: " + error.message);
    } else {
      alert("User profile updated successfully!");
      // After successful update, call onComplete to reset to Phase 1
      onComplete();
    }
  };

  if (!userData) return <p>Loading user data...</p>;

  return (
    <section className="h-full w-[100%] ">
      <form onSubmit={handleSubmit} className="space-y-4 w-[100%] p-6 border rounded shadow">
        <h2 className="text-3xl font-bold text-blue-800">Phase 2: Complete User Profile</h2>



        {/* ----------------------------------- User Details -------------------------------- */}

        <h3 className="text-2xl font-semibold pt-5 underline" >User Details</h3>
        <div className="flex justify-between flex-wrap space-y-5">
          <div className="w-[45%]">
            <label htmlFor="userType" className="font-semibold text-lg">User Type</label>
            <select
              id="userType"
              name="usertype"
              value={userData.usertype}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
              required
            >
              <option value="">Select User Type</option>
              <option value="Admin">Admin</option>
              <option value="Bank">Bank</option>
              <option value="Lawyer">Lawyer</option>
              <option value="Customer">Customer</option>
            </select>
          </div>

          <div className="w-[45%]">
            <label htmlFor="gender" className="font-semibold text-lg">Gender</label>
            <select
              id="gender"
              name="gender"
              value={userData.gender}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>


          <div className="w-[45%]">
            <label className="font-semibold text-lg">Mobile</label>
            <input
              type="tel"
              name="mobile1"
              value={userData.mobile1}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
            />
          </div>

          <div className="w-[45%]">
            <label className="font-semibold text-lg">Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={userData.dob}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
            />
          </div>
        </div>



        {/* -----------------------------Company Details------------------------------------- */}

        <h3 className="text-2xl font-semibold pt-5 underline" >Company Details</h3>
        <div className="w-[100%] flex flex-wrap justify-between space-y-5">
            <div className="w-[45%]">
              <label htmlFor="companyName" className="font-semibold text-lg">Company Name</label>
              <input
                id="companyName"
                type="text"
                name="companyname"
                value={userData.companyname || ""}
                onChange={handleChange}
                className="border border-gray-400 p-2 w-full rounded"
              />
            </div>

            <div className="w-[45%]">
              <label className="font-semibold text-lg">Company Zone</label>
              <input
                type="text"
                name="companyzone"
                value={userData.companyzone || ""}
                onChange={handleChange}
                className="border border-gray-400 p-2 w-full rounded"
              />
            </div>

            <div className="w-[45%]">
              <label className="font-semibold text-lg">Company Branch</label>
              <input
                type="text"
                name="companybranch"
                value={userData.companybranch || ""}
                onChange={handleChange}
                className="border border-gray-400 p-2 w-full rounded"
              />
            </div>
        </div>



        {/* ---------------------------------- Address -------------------------------------- */}

        <h3 className="text-2xl font-semibold pt-5 underline" >Address</h3>
        <div className="flex justify-between w-[100%] flex-wrap space-y-5">
          <div className="w-[45%]">
            <label className="font-semibold text-lg">Address 1</label>
            <input
              type="text"
              name="add1"
              value={userData.add1}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
            />
          </div>

          <div className="w-[45%]">
            <label className="font-semibold text-lg">Address 2</label>
            <input
              type="text"
              name="add2"
              value={userData.add2}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
            />
          </div>

          <div className="w-[45%]">
            <label className="font-semibold text-lg">State</label>
            <input
              type="text"
              name="state"
              value={userData.state}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
            />
          </div>

          <div className="w-[45%]">
            <label className="font-semibold text-lg">City</label>
            <input
              type="text"
              name="city"
              value={userData.city}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
            />
          </div>

          <div className="w-[45%]">
            <label className="font-semibold text-lg">Pincode</label>
            <input
              type="number"
              name="pincode"
              value={userData.pincode || ""}
              onChange={handleChange}
              className="border border-gray-400 p-2 w-full rounded"
            />
          </div>
        </div>


        <div className="w-[100%] flex justify-center pt-10">
          <button
          type="submit"
          className="bg-green-600 text-lg text-white px-4 py-2 rounded " >
            Save Profile
          </button>
        </div>

      </form>
    </section>
  );
};

export default Phase2UserProfile;

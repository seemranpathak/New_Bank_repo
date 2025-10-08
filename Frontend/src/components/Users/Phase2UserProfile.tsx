import React, { useState } from "react";
import { usePhaseContext } from "../../context/PhaseContext";

interface Phase2Props {
  authId: string;
  onComplete: () => void; // callback to go back to Phase 1
  currentUserRole: string;
}

interface UserData {
  // usertype: string;
  companyname?: string | null;
  companyzone?: string | null;
  companybranch?: string | null;
  mobile1?:string;
  add1: string;
  add2?: string;
  state: string;
  city: string;
  pincode?: number | null;
  gender: string;
  dob: string;
}

const Phase2UserProfile: React.FC<Phase2Props> = ({ authId, onComplete, currentUserRole }) => {
  if (!currentUserRole) return null;
  const { setPhase } = usePhaseContext();
  const [ errors, setErrors ] = useState<{ [key: string]: string }>({});

  const [userData, setFormData] = useState<UserData>({
    // usertype: "",
    companyname: null,
    companyzone: null,
    companybranch: null,
    mobile1: "",
    add1: "",
    add2: "",
    state: "",
    city: "",
    pincode: null,
    gender: "",
    dob: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "pincode" ? (value ? Number(value) : null) : value,
    }));
  };
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // Clear previous errors
  setErrors({});

  const newErrors: { [key: string]: string } = {};

  // if (!userData.usertype) newErrors.usertype = "User type is required";
  if (!userData.add1) newErrors.add1 = "Address line 1 is required";
  if (!userData.state) newErrors.state = "State is required";
  if (!userData.city) newErrors.city = "City is required";
  if (!userData.gender) newErrors.gender = "Gender is required";
  if (!userData.dob) newErrors.dob = "Date of birth is required";

  // If there are errors, stop submission
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  // Continue with API call if no errors
  try {
    const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;
    const response = await fetch(`${API_BASE_URL}/api/update-user/${authId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY,
      },
      body: JSON.stringify({ authId, ...userData }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Request failed with ${response.status}`);
    }

    setPhase(1);
    onComplete();
  } catch (err) {
    console.error("Error submitting profile:", err);
  }
};




  return (
    <section className="h-full w-[100%] ">
      <form onSubmit={handleSubmit} className="space-y-4 w-[100%] p-6 border rounded shadow">
        <h2 className="text-3xl font-bold text-blue-800">Phase 2: Complete User Profile</h2>



        {/* ----------------------------------- User Details -------------------------------- */}

        <h3 className="text-2xl font-semibold pt-5 underline" >User Details</h3>
        <div className="flex justify-between flex-wrap space-y-5">
          {/* <div className="w-[45%]"> */}
            {/* <label htmlFor="userType" className="font-semibold text-lg">User Type</label> */}
              {/* <select
                id="userType"
                name="usertype"
                value={userData.usertype}
                onChange={handleChange}
                className="border border-gray-400 p-2 w-full rounded"
                required
              >
                <option value="">Select User Type</option> */}
                {/* Only show Admin if current user is NOT Relationship-Manager
                {currentUserRole !== "Relationship-Manager" && (
                  <option value="Admin">Admin</option>
                )} */}
                {/* <option value="Bank">Bank</option>
                <option value="Relationship-Manager">Relationship-Manager</option>
                <option value="Lawyer">Lawyer</option>
                <option value="Customer">Customer</option>
              </select> */}
              {/* {errors.usertype && <p className="text-red-600 mt-1">{errors.usertype}</p>} */}
          {/* </div> */}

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
            {errors.gender && <p className="text-red-600 mt-1">{errors.gender}</p>}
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
            {errors.mobile1 && <p className="text-red-600 mt-1">{errors.mobile1}</p>}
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
            {errors.dob && <p className="text-red-600 mt-1">{errors.dob}</p>}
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
            {errors.add1 && <p className="text-red-600 mt-1">{errors.add1}</p>}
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
            {errors.add2 && <p className="text-red-600 mt-1">{errors.add2}</p>}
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
             {errors.state && <p className="text-red-600 mt-1">{errors.state}</p>}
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
            {errors.city && <p className="text-red-600 mt-1">{errors.city}</p>}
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

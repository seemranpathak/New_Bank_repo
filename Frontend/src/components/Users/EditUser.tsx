import { useState } from "react";
import { supabase } from "../../supabase";
import { useSelectedUser } from "../../context/SelectedUserContext"

interface EditUserProps {
  setActive: (active: boolean) => void; // only need this to go back
}

function EditUser({ setActive }: EditUserProps) {
  const { selectedUser, setSelectedUser } = useSelectedUser(); // ✅ get user + setter from context


  if (!selectedUser) {
    return <p>No user selected</p>;
  }

  const [formData, setFormData] = useState({
    usertype: selectedUser.usertype || "",
    companyname: selectedUser.companyname || "",
    companyzone: selectedUser.companyzone || "",
    companybranch: selectedUser.companybranch || "",
    mobile1: selectedUser.mobile1 || "",
    add1: selectedUser.add1 || "",
    add2: selectedUser.add2 || "",
    state: selectedUser.state || "",
    city: selectedUser.city || "",
    pincode: selectedUser.pincode || "",
    gender: selectedUser.gender || "",
    dob: selectedUser.dob || "",
    name: selectedUser.name || "",
    email: selectedUser.email || "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Save user updates
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setActive(false); 

    const {
      data: { session },
    } = await supabase.auth.getSession();

    try {
      const res = await fetch(
        `https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/dynamic-processor/api/admin/update-user/${selectedUser.userid}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.access_token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update user");

      setMessage("✅ User updated successfully!");

      setTimeout(() => {
        setSelectedUser({
          ...selectedUser,
          ...formData,
          pincode: formData.pincode ? Number(formData.pincode) : null,
          mobile1: formData.mobile1 ? Number(formData.mobile1) : 0,
        });
      }, 1000);
    } catch (err: any) {
      setMessage(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };
  return (
   <section className="bg-white w-[100%] h-[100%] flex flex-col  items-center">
  <form
    onSubmit={handleSubmit}
    className="w-[100%] flex flex-wrap"
  >
     <h2 className="text-3xl text-indigo-500 font-bold mb-4">Edit User</h2>
     <div className="w-full border-b border-gray-300 mb-5" />
     <div className="flex w-[100%] justify-between">
      <div className="w-[45%]">
    <label className="block text-sm font-medium mb-1">Full Name</label>
    <input
      name="name"
      value={formData.name}
      onChange={handleChange}
      placeholder="Full Name"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label className="block text-sm font-medium mb-1">Email</label>
    <input
      name="email"
      type="email"
      value={formData.email}
      onChange={handleChange}
      placeholder="Email"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label className="block text-sm font-medium mb-1">Mobile</label>
    <input
      name="mobile1"
      type="tel"
      value={formData.mobile1}
      onChange={handleChange}
      placeholder="Mobile"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label className="block text-sm font-medium mb-1">User Type</label>
    <input
      name="usertype"
      value={formData.usertype}
      onChange={handleChange}
      placeholder="User Type"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label className="block text-sm font-medium mb-1">Company Name</label>
    <input
      name="companyname"
      value={formData.companyname}
      onChange={handleChange}
      placeholder="Company Name"
      className="block w-full mb-3 p-2 border rounded"
      />

    <label className="block text-sm font-medium mb-1">Company Zone</label>
    <input
      name="companyzone"
      value={formData.companyzone}
      onChange={handleChange}
      placeholder="Company Zone"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label className="block text-sm font-medium mb-1">Company Branch</label>
    <input
      name="companybranch"
      value={formData.companybranch}
      onChange={handleChange}
      placeholder="Company Branch"
      className="block w-full mb-3 p-2 border rounded"
    />
    </div>

    <div className="w-[45%]">
    <label className="block text-sm font-medium mb-1">Address 1</label>
    <input
      name="add1"
      value={formData.add1}
      onChange={handleChange}
      placeholder="Address Line 1"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label className="block text-sm font-medium mb-1">Address 2</label>
    <input
      name="add2"
      value={formData.add2}
      onChange={handleChange}
      placeholder="Address Line 2"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label className="block text-sm font-medium mb-1">State</label>
    <input
      name="state"
      value={formData.state}
      onChange={handleChange}
      placeholder="State"
      className="block w-full mb-3 p-2 border rounded"
      />

    <label className="block text-sm font-medium mb-1">City</label>
    <input
      name="city"
      value={formData.city}
      onChange={handleChange}
      placeholder="City"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label className="block text-sm font-medium mb-1">Pincode</label>
    <input
      name="pincode"
      value={formData.pincode}
      onChange={handleChange}
      placeholder="Pincode"
      className="block w-full mb-3 p-2 border rounded"
    />

    <label htmlFor="gender" className="block text-sm font-medium mb-1">Gender</label>
    <select
      id="gender"
      name="gender"
      value={formData.gender}
      onChange={handleChange}
      className="block w-full mb-3 p-2 border rounded"
    >
      <option value="">Select Gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
    </select>

    <label htmlFor="dob" className="block text-sm font-medium mb-1">Date of Birth</label>
    <input
      id="dob"
      name="dob"
      type="date"
      value={formData.dob}
      onChange={handleChange}
      className="block w-full mb-3 p-2 border rounded"
      />
    </div>
    </div>
    
    <button
      type="submit"
      disabled={loading}
      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50 mx-auto mt-5"
    >
      {loading ? "Saving..." : "Save Changes"}
    </button>

    {message && <p className="mt-3 text-sm">{message}</p>}
  </form>
</section>


  );
}

export default EditUser;

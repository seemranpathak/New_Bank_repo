import React, { useEffect, useState } from "react";
import { supabase } from "../../supabase";
import { FaCalendarAlt } from "react-icons/fa";

const AddNewUsers: React.FC = () => {
  const [authId, setAuthId] = useState<string>("");
  const [formData, setFormData] = useState({
    usertype: "",
    add1: "",
    add2: "",
    state: "",
    city: "",
    gender: "",
    mobile1: "",
    status: 1,
    webaccess: 1,
    dob: "",
    companyname: "",
    companyzone: "",
    companybranch: "",
    pincode: ""
  });

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setAuthId(user.id);

        const { data, error } = await supabase
          .from("Users")
          .select("*")
          .eq("auth_id", user.id)
          .single();

        if (!error && data) {
          setFormData({
            usertype: data.usertype || "",
            add1: data.add1 || "",
            add2: data.add2 || "",
            state: data.state || "",
            city: data.city || "",
            gender: data.gender || "",
            mobile1: data.mobile1?.toString() || "",
            status: data.status || 1,
            webaccess: data.webaccess || 1,
            dob: data.dob || "",
            companyname: data.companyname || "",
            companyzone: data.companyzone || "",
            companybranch: data.companybranch || "",
            pincode: data.pincode?.toString() || ""
          });
        }
      }
    };
    getUser();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase
      .from("Users")
      .update(formData)
      .eq("auth_id", authId);

    if (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile.");
    } else {
      alert("Profile updated successfully!");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-indigo-700 mb-8 border-b pb-4">
          Add / Update User Details
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Basic Info */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* User Type */}
            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  User Type
                </label>
                <select
                  name="usertype"
                  value={formData.usertype}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  required
                >
                  <option value="">Select User Type</option>
                  <option value="Admin">Admin</option>
                  <option value="Bank">Bank</option>
                  <option value="Customer">Customer</option>
                  <option value="Lawyer">Lawyer</option>
                </select>
              </div>

              {/* Gender Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="N/A">N/A</option>
                </select>
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Mobile Number
                </label>
                <input
                  type="text"
                  name="mobile1"
                  value={formData.mobile1}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  required
                />
              </div>

              {/* DOB */}
             
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Date of Birth
                </label>
                <div className="relative">
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none pr-10"
                    required
                  />
                  <FaCalendarAlt
                    className="absolute right-3 top-3 text-gray-500 cursor-pointer"
                    onClick={() => {
                      // Simulate clicking the date input when the icon is clicked
                      const dobInput = document.querySelector<HTMLInputElement>('input[name="dob"]');
                      dobInput?.showPicker?.(); // Modern browsers
                      dobInput?.focus(); // Fallback for others
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Address */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Address Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: "Address Line 1", name: "add1" },
                { label: "Address Line 2", name: "add2" },
                { label: "City", name: "city" },
                { label: "State", name: "state" },
                { label: "Pincode", name: "pincode" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    name={field.name}
                    value={(formData as any)[field.name]}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Company Info */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Company Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: "Company Name", name: "companyname" },
                { label: "Company Zone", name: "companyzone" },
                { label: "Company Branch", name: "companybranch" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    name={field.name}
                    value={(formData as any)[field.name]}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400 transition duration-200"
            >
              Save User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNewUsers;

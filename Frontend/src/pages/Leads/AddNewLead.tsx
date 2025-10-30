import { useState } from "react";
import { supabase } from "../../supabase";

export default function AddNewLead() {
  const [formData, setFormData] = useState({
    // userid: "",
    // lawyerid: "",
    // bankid: "",
    handledbyid: "",
    leadtype: "",
    custname: "",
    custphone: "",
    custemail: "",
    custpan: "",
    leaddes: "",
    typeofwork: "",
    leadstatus: "",
  });

  const handleChange = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >
) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};


  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const currentTime = new Date().toISOString();

  // 1️⃣ Get logged-in user's UUID from Supabase Auth
  const { data: authUser, error: authError } = await supabase.auth.getUser();
  if (authError || !authUser?.user) {
    alert("Unable to get user. Please log in again.");
    return;
  }

  // 2️⃣ Build the payload — no bankid needed, trigger will fill it
  const leadData = {
    userid: authUser.user.id, // pass UUID here
    handledbyid: formData.handledbyid ? parseInt(formData.handledbyid, 10) : null,
    leadtype: formData.leadtype,
    custname: formData.custname,
    custphone: formData.custphone,
    custemail: formData.custemail,
    custpan: formData.custpan,
    leaddes: formData.leaddes,
    typeofwork: formData.typeofwork,
    leadstatus: formData.leadstatus,
    createdt: currentTime,
    lastupdate: currentTime,
  };

  // 3️⃣ Insert into Leads
  const { error } = await supabase.from("Leads").insert([leadData]);

  if (error) {
    console.error("Error adding lead:", error);
    alert("Error adding lead: " + error.message);
  } else {
    alert("Lead added successfully!");
    setFormData({
      handledbyid: "",
      leadtype: "",
      custname: "",
      custphone: "",
      custemail: "",
      custpan: "",
      leaddes: "",
      typeofwork: "",
      leadstatus: "",
    });
  }
};


  return (
  <section className="w-[100%] m-0 mx-auto rounded-3xl border shadow ">
    <div className="bg-white w-[100%] rounded-3xl  p-8">
      <h2 className="text-4xl font-bold text-indigo-600 mb-8 border-b pb-4">
        Add New Lead
      </h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Lead Info */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Lead Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              // { label: "User ID", name: "userid", type: "number" },
              // { label: "Lawyer ID", name: "lawyerid", type: "number" },
              // { label: "Bank ID", name: "bankid", type: "number" },
              { label: "Handled By ID", name: "handledbyid", type: "number" },
              { label: "Lead Type", name: "leadtype", type: "text" },
            ].map((field) => (
              <div key={field.name}>
                <label htmlFor="formField" className="block text-sm font-medium text-gray-600 mb-1">
                  {field.label}
                </label>
                <input
                  id="formField"
                  type={field.type}
                  name={field.name}
                  value={(formData as any)[field.name]}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
              </div>
            ))}

            {/* Type of Work Dropdown */}
            <div>
              <label htmlFor="typeOfWork"  className="block text-sm font-medium text-gray-600 mb-1">
                Type of Work
              </label>
              <select
              id="typeOfWork"
                name="typeofwork"
                value={formData.typeofwork}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                required
              >
                <option value="">Select Type of Work</option>
                <option value="138 Matters">138 Matters</option>
                <option value="Case Filings">Case Filings</option>
                <option value="Draft Document">Draft Document</option>
                <option value="Interim Search Report">Interim Search Report</option>
                <option value="NOI">ΝΟΙ</option>
                <option value="Notary & Attestation">Notary & Attestation</option>
                <option value="Registration">Registration</option>
                <option value="SERFESI Matters">SERFESI Matters</option>
                <option value="Second Opinion on Title">Second Opinion on Title</option>
                <option value="Supplementary">Supplementary</option>
                <option value="Takeover">Takeover</option>
                <option value="Title Complete Report">Title Complete Report</option>
                <option value="Vetting Report">Vetting Report</option>
              </select>
            </div>

            {/* Lead Status Dropdown
            <div>
              <label htmlFor="leadStatus"  className="block text-sm font-medium text-gray-600 mb-1">
                Lead Status
              </label>
              <select
                id="leadStatus"
                name="leadstatus"
                value={formData.leadstatus}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                required
              >
                <option value="">Select Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div> */}
          </div>
        </div>

        {/* Section 2: Customer Info */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Customer Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "Customer Name", name: "custname", type: "text" },
              { label: "Customer Phone", name: "custphone", type: "text" },
              { label: "Customer Email", name: "custemail", type: "email" },
              { label: "Customer PAN", name: "custpan", type: "text" },
            ].map((field) => (
              <div key={field.name}>
                <label htmlFor="formField2" className="block text-sm font-medium text-gray-600 mb-1">
                  {field.label}
                </label>
                <input
                  id="formField2"
                  type={field.type}
                  name={field.name}
                  value={(formData as any)[field.name]}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Description */}
        <div>
          <label htmlFor="leadDescription" className="text-xl font-semibold text-gray-800 mb-4">Lead Description</label>
          <textarea
            id="leadDescription"
            name="leaddes"
            value={formData.leaddes}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400 transition duration-200"
          >
            Add Lead
          </button>
        </div>
      </form>
    </div>
  </section>
);
}

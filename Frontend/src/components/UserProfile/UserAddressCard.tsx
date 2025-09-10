import { useState, useEffect } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import { useUser } from "../../context/UserContext";
import { supabase } from "../../supabase";

export default function UserAddressCard() {
  const { isOpen, openModal, closeModal } = useModal();
  const { user, setUser } = useUser();

  const [formData, setFormData] = useState({
    add1: "",
    add2: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Sync form with context whenever user changes
  useEffect(() => {
    if (user) {
      setFormData({
        add1: user.add1 || "",
        add2: user.add2 || "",
        city: user.city || "",
        state: user.state || "",
        pincode: user.pincode?.toString() || "",
      });
    }
  }, [user]);

  if (!user) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

 const handleSave = async () => {
  setLoading(true);
  setMessage("");

  try {
    // ✅ Log session to confirm
    const { data: { session } } = await supabase.auth.getSession();
    console.log("DEBUG: session", session);

    if (!session?.user) {
      throw new Error("No logged-in user found. Please log in again.");
    }

    console.log("DEBUG: Updating user with data", formData);

    // ✅ Update user row using userid from context (not auth_id)
    const { data, error } = await supabase
      .from("Users")
      .update({
        add1: formData.add1,
        add2: formData.add2,
        city: formData.city,
        state: formData.state,
        pincode: Number(formData.pincode),
      })
      .eq("userid", user.userid) // ✅ Use userid from context
      .select()
      .single();

    if (error) throw error;

    console.log("DEBUG: Updated row", data);

    if (!data) {
      throw new Error("No user found to update. Please check your database.");
    }

    // ✅ Update global context with new user data
    setUser(data);

    setMessage("✅ Address updated successfully!");
    closeModal();
  } catch (err: any) {
    console.error("Update error:", err);
    setMessage(`❌ ${err.message}`);
  } finally {
    setLoading(false);
  }
};

  

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
              Address
            </h4>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Main Address</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.add1}</p>
              </div>

              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Alternate Address</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.add2}</p>
              </div>

              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">City</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.city}</p>
              </div>

              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">State</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.state}</p>
              </div>

              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Pincode</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.pincode}</p>
              </div>
            </div>
          </div>

          <button
            onClick={openModal}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
          >
            <svg
              className="fill-current"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
                fill=""
              />
            </svg>
            Edit
          </button>
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] m-4">
        <div className="relative w-full p-4 overflow-y-auto bg-white no-scrollbar rounded-3xl dark:bg-gray-900 lg:p-11">
          <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">Edit Address</h4>
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
            Update your address details.
          </p>

          <form className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
              <div>
                <Label>Main Address</Label>
                <Input name="add1" value={formData.add1} onChange={handleChange} />
              </div>

              <div>
                <Label>Alternate Address</Label>
                <Input name="add2" value={formData.add2} onChange={handleChange} />
              </div>

              <div>
                <Label>City</Label>
                <Input name="city" value={formData.city} onChange={handleChange} />
              </div>

              <div>
                <Label>State</Label>
                <Input name="state" value={formData.state} onChange={handleChange} />
              </div>

              <div>
                <Label>Pincode</Label>
                <Input name="pincode" value={formData.pincode} onChange={handleChange} />
              </div>
            </div>

            {message && (
              <p className="text-sm mt-2 text-center text-red-500">{message}</p>
            )}

            <div className="flex items-center gap-3 px-2 mt-6 lg:justify-end">
              <Button size="sm" variant="outline" onClick={closeModal}>
                Close
              </Button>
              <Button size="sm" onClick={handleSave} disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
}

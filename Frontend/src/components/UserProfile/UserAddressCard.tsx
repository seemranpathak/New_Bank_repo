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
  const { user, setUser, isLoading } = useUser();

  const [formData, setFormData] = useState({
    add1: "",
    add2: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Sync formData whenever user changes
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

  if (isLoading || !user) {
    return (
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6 animate-pulse">
        <div className="h-6 w-32 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 w-24 bg-gray-300 rounded mb-1"></div>
        <div className="h-4 w-20 bg-gray-300 rounded"></div>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage("");

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) throw new Error("No logged-in user found.");

      const { data, error } = await supabase
        .from("Users")
        .update({
          add1: formData.add1,
          add2: formData.add2,
          city: formData.city,
          state: formData.state,
          pincode: Number(formData.pincode),
        })
        .eq("userid", user.userid)
        .select()
        .single();

      if (error) throw error;
      if (!data) throw new Error("Failed to update address.");

      setUser(data);
      setMessage("✅ Address updated successfully!");
      closeModal();
    } catch (err: any) {
      console.error("Update error:", err);
      setMessage(`❌ ${err.message || "Failed to update address."}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          {/* Address Info */}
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

          {/* Edit Button */}
          <button
            onClick={openModal}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
          >
            Edit
          </button>
        </div>
      </div>

      {/* Modal */}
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
              <p
                className={`text-sm mt-2 text-center ${
                  message.startsWith("✅") ? "text-green-500" : "text-red-500"
                }`}
              >
                {message}
              </p>
            )}

            <div className="flex items-center gap-3 px-2 mt-6 lg:justify-end">
              <Button size="sm" variant="outline" onClick={closeModal}>Close</Button>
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

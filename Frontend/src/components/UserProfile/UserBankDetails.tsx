import { useState, useEffect } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import { useUser } from "../../context/UserContext";
import { supabase } from "../../supabase";

export default function UserBankDetails() {
  const { isOpen, openModal, closeModal } = useModal();
  const { user, setUser, isLoading } = useUser();

  const [formData, setFormData] = useState({
    bank_name: "",
    bank_acc_name: "",
    bank_acc_number: 0,
    bank_branch: "",
    bank_ifsc: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Sync formData whenever user changes
  useEffect(() => {
    if (user) {
      setFormData({
        bank_name: user.bank_name || "",
        bank_acc_name: user.bank_acc_name || "",
        bank_acc_number: user.bank_acc_number,
        bank_branch: user.bank_branch || "",
        bank_ifsc: user.bank_ifsc || "",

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
          bank_name: formData.bank_name,
          bank_acc_name: formData.bank_acc_name,
          bank_acc_number: formData.bank_acc_number,
          bank_branch: formData.bank_branch,
          bank_ifsc: formData.bank_ifsc,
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
              Bank Information
            </h4>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Bank Name</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.bank_name}</p>
              </div>
              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Bank Bracnh</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.bank_branch}</p>
              </div>
              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Bank Account Name</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.bank_acc_name}</p>
              </div>
              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Bank Account Number</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.bank_acc_number}</p>
              </div>
              <div>
                <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Bank IFSC</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.bank_ifsc}</p>
              </div>
            </div>
          </div>

          {/* Edit Button */}
          <button
            onClick={openModal}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 card-theme px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:card-theme/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
          >
            Edit
          </button>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] m-4">
        <div className="relative w-full p-4 overflow-y-auto card-theme no-scrollbar rounded-3xl dark:bg-gray-900 lg:p-11">
          <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">Edit Address</h4>
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
            Update your address details.
          </p>

          <form className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
              <div>
                <Label>Bank Name</Label>
                <Input name="add1" value={formData.bank_name} onChange={handleChange} />
              </div>
              <div>
                <Label>Bank Branch</Label>
                <Input name="add2" value={formData.bank_branch} onChange={handleChange} />
              </div>
              <div>
                <Label>Bank Account Name</Label>
                <Input name="city" value={formData.bank_acc_name} onChange={handleChange} />
              </div>
              <div>
                <Label>Bank Account Number</Label>
                <Input name="state" value={formData.bank_acc_number} onChange={handleChange} />
              </div>
              <div>
                <Label>Bank IFSC</Label>
                <Input name="pincode" value={formData.bank_ifsc} onChange={handleChange} />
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

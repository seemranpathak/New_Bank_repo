import { useState, useEffect } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import { useUser } from "../../context/UserContext";
import { supabase } from "../../supabase";

export default function UserInfoCard() {
  const { isOpen, openModal, closeModal } = useModal();
  const { user, setUser, isLoading } = useUser();

  const [formData, setFormData] = useState({
    email: "",
    gender: "",
    phone: "",
    dob: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Sync formData whenever user changes
  useEffect(() => {
    if (user) {
      setFormData({
        email: user.email || "",
        gender: user.gender || "",
        phone: user.mobile1 ? String(user.mobile1) : "",
        dob: user.dob || "",
      });
    }
  }, [user]);

  // Show skeleton while loading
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
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !session?.user) {
        throw new Error("Unable to verify user session.");
      }

      const { data, error } = await supabase
        .from("Users")
        .update({
          gender: formData.gender,
          email: formData.email,
          mobile1: Number(formData.phone),
          dob: formData.dob,
        })
        .eq("auth_id", session.user.id)
        .select()
        .single();

      if (error) throw error;
      if (!data) throw new Error("Failed to update user.");

      setUser(data);

      setMessage("✅ Profile updated successfully!");
      closeModal();
    } catch (err: any) {
      console.error("Update error:", err);
      setMessage(`❌ ${err.message || "Failed to update profile."}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        {/* User Info */}
        <div>
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
            Personal Information
          </h4>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
            <div>
              <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Email address</p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.email}</p>
            </div>
            <div>
              <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Gender</p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.gender}</p>
            </div>
            <div>
              <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Phone</p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.mobile1}</p>
            </div>
            <div>
              <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Date of Birth</p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">{user.dob}</p>
            </div>
          </div>
        </div>

        {/* Edit Button */}
        <button
          onClick={openModal}
          disabled={!user || isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 card-theme px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:card-theme/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
        >
          Edit
        </button>
      </div>

      {/* Modal */}
      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[500px] m-4">
        <div className="relative w-full max-w-[700px] overflow-y-auto rounded-3xl card-theme p-4 dark:bg-gray-900">
          <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
            Edit Personal Information
          </h4>
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
            Update your details to keep your profile up-to-date.
          </p>

          <form className="flex flex-col">
            <div className="custom-scrollbar h-[370px] overflow-y-auto px-2 pb-3 flex flex-col gap-4">
              <div>
                <Label>Gender</Label>
                <Input type="text" name="gender" value={formData.gender} onChange={handleChange} />
              </div>
              <div>
                <Label>Phone</Label>
                <Input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
              </div>
              <div>
                <Label>Email Address</Label>
                <Input type="email" name="email" value={formData.email} onChange={handleChange} />
              </div>
              <div>
                <Label>Date of Birth</Label>
                <Input type="date" name="dob" value={formData.dob} onChange={handleChange} />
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
    </div>
  );
}

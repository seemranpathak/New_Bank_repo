import { useState, useEffect } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import userIcon from "../../icons/user.png";
import { useUser } from "../../context/UserContext";
import { supabase } from "../../supabase";

export default function UserMetaCard() {
  const { isOpen, openModal, closeModal } = useModal();
  const { user, setUser, isLoading } = useUser();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Sync formData whenever user changes
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.mobile1?.toString() || "",
        bio: user.usertype || "",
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
      // Update user in Supabase using userid
      const { data, error } = await supabase
        .from("Users")
        .update({
          name: formData.name,
          email: formData.email,
          mobile1: Number(formData.phone),
          usertype: formData.bio,
        })
        .eq("userid", user.userid)
        .select()
        .single();

      if (error) throw error;

      if (!data) throw new Error("Failed to update user.");

      // Update global context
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
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col items-center w-full gap-6 xl:flex-row">
            <div className="w-20 h-20 overflow-hidden border border-gray-200 rounded-full dark:border-gray-800">
              <img src={userIcon} alt="user" />
            </div>
            <div className="order-3 xl:order-2">
              <h4 className="mb-2 text-lg font-semibold text-center text-gray-800 dark:text-white/90 xl:text-left">
                {user.name}
              </h4>
              <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">{user.usertype}</p>
                <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block"></div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{user.city}, {user.state}</p>
              </div>
            </div>
          </div>
          <button
            onClick={openModal}
            disabled={!user || isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 card-theme px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:card-theme/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
          >
            Edit
          </button>
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[450px] m-4">
        <div className="relative w-full max-w-[450px] overflow-y-auto rounded-3xl card-theme p-4 dark:bg-gray-900">
          <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">Edit Personal Information</h4>
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
            Update your details to keep your profile up-to-date.
          </p>

          <form className="flex flex-col">
            <div className="custom-scrollbar h-[270px] overflow-y-auto px-2 pb-3 grid grid-cols-1 gap-x-6 gap-y-5">
              <div>
                <Label>Name</Label>
                <Input name="name" value={formData.name} onChange={handleChange} />
              </div>
              <div>
                <Label>Email</Label>
                <Input name="email" value={formData.email} onChange={handleChange} />
              </div>
              <div>
                <Label>Phone</Label>
                <Input name="phone" value={formData.phone} onChange={handleChange} />
              </div>
              {/* <div>
                <Label>Bio / User Type</Label>
                <Input name="bio" value={formData.bio} onChange={handleChange} />
              </div> */}
            </div>

            {message && <p className="text-sm mt-2 text-center text-red-500">{message}</p>}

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

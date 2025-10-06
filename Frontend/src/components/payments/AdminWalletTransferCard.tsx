import { useState, useEffect, useRef } from "react";
import { supabase } from "../../supabase";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

export interface User {
  userid: number;
  name: string;
  email: string;
  usertype: "Admin" | "Lawyer" | "Customer";
}

interface AdminWalletTransferCardProps {
  onClose: () => void;
}

export default function AdminWalletTransferCard({ onClose }: AdminWalletTransferCardProps) {
  const { currentUser } = useAuth();
  const [adminWallet, setAdminWallet] = useState<number>(0);
  const [users, setUsers] = useState<User[]>([]);
  const [targetUserId, setTargetUserId] = useState<number | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>("");


  const cardRef = useRef<HTMLDivElement>(null);
  const ADMIN_ID = currentUser?.userid;

  // ✅ Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  // ✅ Fetch Admin Wallet
  const fetchAdminWallet = async () => {
    if (!ADMIN_ID) return;
    const { data, error } = await supabase
      .from("Wallets")
      .select("balance")
      .eq("user_id", ADMIN_ID)
      .single();
    if (error) {
      console.error("Failed to fetch Admin wallet:", error);
      return;
    }
    setAdminWallet(data.balance);
  };

  // ✅ Fetch Users (exclude Admin)
  const fetchUsers = async () => {
    if (!ADMIN_ID) return;
    const { data, error } = await supabase
      .from("Users")
      .select("*")
      .neq("userid", ADMIN_ID);
    if (error) {
      console.error("Failed to fetch users:", error);
      return;
    }
    setUsers(data);
  };

  useEffect(() => {
    fetchAdminWallet();
    fetchUsers();
  }, [ADMIN_ID]);

  // ✅ Handle Transfer with multiple-of-100 validation
// ✅ Handle Transfer with multiple-of-100 validation and success message
const handleTransfer = async () => {
  if (!targetUserId || amount <= 0) {
    toast.error("Select a user and enter a valid amount");
    return;
  }

  if (amount % 100 !== 0) {
    toast.error("Amount must be a multiple of 100");
    return;
  }

  if (amount > adminWallet) {
    toast.error("Insufficient Admin balance");
    return;
  }

  setLoading(true);
  setSuccessMessage(""); // clear previous success

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Admin-wallet",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY,
          Authorization: `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({
          admin_id: ADMIN_ID,
          target_user_id: targetUserId,
          amount,
        }),
      }
    );

    const data = await res.json();

    if (res.ok) {
      toast.success(data.message || "Transfer successful");
      setSuccessMessage(data.message || "Transfer successful"); // inline message
      setAmount(0);
      setTargetUserId(null);
      fetchAdminWallet(); // refresh balance
      setTimeout(() => setSuccessMessage(""), 5000); // auto-hide after 5s
    } else {
      toast.error(data.error || "Transfer failed");
    }
  } catch (err) {
    console.error("Transfer failed:", err);
    toast.error("Something went wrong");
  } finally {
    setLoading(false);
  }
};


  if (!ADMIN_ID) return null;
  

  const isAmountValid = amount > 0 && amount % 100 === 0;

  return (
    <div
      ref={cardRef}
      className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200 fixed transform -translate-x-1/2 -translate-y-1/2 top-[50%] left-[50%] z-50"
    >
      <h2 className="text-xl font-semibold mb-4">Transfer Money from Wallet</h2>
      <p className="mb-4">
        <strong>Admin Balance:</strong> ₹{adminWallet.toLocaleString()}
      </p>

      {/* Select User */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Select User</label>
        <select
          className="w-full border rounded px-3 py-2"
          value={targetUserId ?? ""}
          onChange={(e) => setTargetUserId(Number(e.target.value))}
        >
          <option value="">-- Select User --</option>
          {users
            .filter((user) => user.usertype === "Lawyer" || user.usertype === "Customer")
            .map((user) => (
              <option key={user.userid} value={user.userid}>
                {user.name}
              </option>
            ))}
        </select>
      </div>

      {/* Amount Input */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Amount (₹)</label>
        <input
        type="text" // <-- use text instead of number
        className="w-full border rounded px-3 py-2"
        placeholder="Must be multiple of 100"
        value={amount === 0 ? "" : amount} // prevents leading 0
        onChange={(e) => {
            const val = e.target.value.replace(/\D/g, ""); // only digits
            setAmount(val ? Number(val) : 0);
        }}
        />
        {amount > 0 && !isAmountValid && (
          <p className="text-red-500 text-sm mt-1">Amount must be a multiple of 100</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
        <button
          className={`px-4 py-2 rounded ${
            isAmountValid
              ? "bg-indigo-600 text-white hover:bg-indigo-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
          disabled={!isAmountValid || loading}
          onClick={handleTransfer}
        >
          {loading ? "Transferring..." : "Transfer"}
        </button>
      </div>
        {successMessage && (
        <p className="text-green-600 font-medium mt-2">{successMessage}</p>
        )}
    </div>
  );
}

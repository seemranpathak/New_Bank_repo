import { useState, useEffect } from "react";
import { supabase } from "../../supabase"; // your supabase client
import toast from "react-hot-toast"; // optional, for notifications

interface User {
  userid: number;
  name: string;
}

export default function AdminWalletTransferCard() {
  const [adminWallet, setAdminWallet] = useState<number>(0);
  const [users, setUsers] = useState<User[]>([]);
  const [targetUserId, setTargetUserId] = useState<number | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const ADMIN_ID = 1; // Replace with actual admin ID dynamically if needed

  // Fetch Admin Wallet
  const fetchAdminWallet = async () => {
    const { data, error } = await supabase
      .from("Wallets")
      .select("*")
      .eq("user_id", ADMIN_ID)
      .single();
    if (error) {
      console.error("Failed to fetch Admin wallet:", error);
      return;
    }
    setAdminWallet(data.balance);
  };

  // Fetch all users for selection
  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from("Users")
      .select("*")
      .neq("userid", ADMIN_ID); // exclude admin
    if (error) {
      console.error("Failed to fetch users:", error);
      return;
    }
    setUsers(data);
  };

  useEffect(() => {
    fetchAdminWallet();
    fetchUsers();
  }, []);

  const handleTransfer = async () => {
    if (!targetUserId || amount <= 0) {
      toast.error("Select a user and enter a valid amount");
      return;
    }
    if (amount > adminWallet) {
      toast.error("Insufficient Admin balance");
      return;
    }

    setLoading(true);
    try {
         const {
        data: { session },
      } = await supabase.auth.getSession();
      const res = await fetch("https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Admin-wallet", {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY,
            Authorization:`Bearer ${session?.access_token}`,

        },
        body: JSON.stringify({
          admin_id: ADMIN_ID,
          target_user_id: targetUserId,
          amount
        })
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "Transfer successful");
        setAmount(0);
        setTargetUserId(null);
        fetchAdminWallet(); // refresh balance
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

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold mb-4">Transfer Money from Wallet</h2>
      <p className="mb-4">
        <strong>Admin Balance:</strong> ₹{adminWallet}
      </p>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Select User</label>
        <select
          className="w-full border rounded px-3 py-2"
          value={targetUserId ?? ""}
          onChange={(e) => setTargetUserId(Number(e.target.value))}
        >
          <option value="">-- Select User --</option>
          {users.map((user) => (
            <option key={user.userid} value={user.userid}>
              {user.name} (ID: {user.userid})
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Amount</label>
        <input
          type="number"
          className="w-full border rounded px-3 py-2"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </div>

      <button
        className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-50"
        disabled={loading}
        onClick={handleTransfer}
      >
        {loading ? "Transferring..." : "Transfer"}
      </button>
    </div>
  );
}

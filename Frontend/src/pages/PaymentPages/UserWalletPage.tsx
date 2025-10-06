import { useEffect, useState, useRef } from "react";
import { supabase } from "../../supabase";
import CheckoutButton from "../../components/payments/CheckoutButton";
import { TransactionProvider } from "../../context/TransactionContext";
import TransactionsTable from "../../components/payments/TransactionsTable";
import { useNavigate } from "react-router-dom";
import AdminWalletTransferCard from "../../components/payments/AdminWalletTransferCard";
import { useAuth } from "../../context/AuthContext";



interface Wallet {
  wallet_id: number;
  user_id: number;
  balance: number;
}

interface BillingInfo {
  name: string;
  address: string;
  email: string;
  phone: string;
}

export default function UserWalletPage() {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);
  const { currentUser } = useAuth();
  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    name: "",
    address: "",
    email: "",
    phone: "",
  });
  const [autofill, setAutofill] = useState(false);
  
  const [topupAmount, setTopupAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>("");
  
  const topupOptions = [100, 200, 500, 1000, 2000];
  const [openAddFund, setOpenAddFund] = useState(false);
  const [openTransferCard, setOpenTransferCard] = useState(false)
  const addFundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (addFundRef.current && !addFundRef.current.contains(event.target as Node)) {
        setOpenAddFund(false);
      }
    };

    if (openAddFund) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openAddFund]);


  const handleToggleCard = ()=>{
    setOpenTransferCard(!openTransferCard)
  }

  useEffect(() => {
      const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          navigate("/login"); // Not logged in
          return;
        }

        const usertype = ((user.app_metadata as any)?.usertype || "").toLowerCase();

        if (["admin", "customer", "lawyer"].includes(usertype)) {
          setAuthorized(true);
        } else {
          navigate("/"); // Not authorized, go to homepage
        }

        setLoading(false);
      };

      checkUser();
    }, [navigate]);

  const handleToggle = ()=>{
    setOpenAddFund(!openAddFund)
  }

  const fetchWallet = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.user) throw new Error("User not logged in");

      const { data: user, error: userError } = await supabase
        .from("Users")
        .select("*")
        .eq("auth_id", session.user.id)
        .maybeSingle();

      if (userError || !user) throw new Error("User not found");

      if (autofill) {
        setBillingInfo({
          name: user.name,
          email: user.email,
          phone: user.mobile1 || user.phone,
          address: user.add1 || "",
        });
      }

      const { data: walletData, error: walletError } = await supabase
        .from("Wallets")
        .select("*")
        .eq("user_id", user.userid)
        .maybeSingle();

      if (walletError) throw walletError;

      if (!walletData) {
        const { data: newWallet, error: createError } = await supabase
          .from("Wallets")
          .insert([{ user_id: user.userid, balance: 0 }])
          .select()
          .maybeSingle();

        if (createError) throw createError;
        setWallet(newWallet);
      } else {
        setWallet(walletData);
      }

      setLoading(false);

      const subscription = supabase
        .channel(`wallet-${user.userid}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "Wallets",
            filter: `user_id=eq.${user.userid}`,
          },
          (payload) => {
            if (payload.new) setWallet(payload.new as Wallet);
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(subscription);
      };
    } catch (err) {
      console.error("❌ Failed to fetch wallet:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWallet();
  }, [autofill]);

  // Fixed custom amount handler
  const handleCustomAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    // Always update the input so user can type freely
    setCustomAmount(value);

    const num = Number(value);
    // Update topupAmount only if >=100 and multiple of 100
    if (num >= 100 && num % 100 === 0) {
      setTopupAmount(num);
    }
  };

  const isFormValid =
    billingInfo.name &&
    billingInfo.address &&
    billingInfo.email &&
    billingInfo.phone &&
    (!customAmount || Number(customAmount) % 100 === 0);

  if (loading) return <div className="p-8">Loading wallet...</div>;

  if (!authorized) return null; // or navigate("/")

  return (
    <section className="min-h-[100vh] bg-white shadow border rounded-3xl p-8">
        <div className="flex justify-between border-b pb-6 mb-6">
          <div className="text-4xl text-indigo-600 font-bold">
              <h3>Wallet</h3>
          </div>

          <div className="flex items-center">
            <span className="font-semibold text-xl pr-1"> Balance: </span>
            <div className=" space-x-2 rounded-md">
              <span className="text-indigo-600 font-semibold text-lg pl-1 border p-2 rounded">
              ₹{wallet?.balance.toLocaleString() || 0}
              </span>
              <button 
              onClick={handleToggle}
              className="bg-green-500 p-2 rounded-md">
                Add Funds
              </button>
              {currentUser?.usertype === "Admin" && (
                <button 
                  onClick={handleToggleCard}
                  className="bg-blue-500 p-2 rounded-md"
                >
                  Transfer
                </button>
              )}
            </div>
          </div>
        </div>
          <div>
            <TransactionProvider>
              <TransactionsTable />
            </TransactionProvider>
          </div>
        {openAddFund &&
        <div
        ref={addFundRef}
        className=" mx-auto  w-[30%] rounded-xl shadow border fixed transform -translate-x-1/2 -translate-y-1/2 top-[50%] left-[50%]">
          <div className=" bg-white border p-8 rounded-xl">

          <h3 className="text-xl font-semibold mb-2">Add Funds</h3>
          <div className="mb-2 flex items-center gap-2">
              <input
              type="checkbox"
              checked={autofill}
              onChange={(e) => setAutofill(e.target.checked)}
              />
              <label>Autofill with my account info</label>
              {autofill && (
              <span className="ml-auto text-sm text-green-600 font-medium">
                  Autofill applied ✅
              </span>
              )}
          </div>

          <form className="space-y-3 mb-6">
              <input
              type="text"
              placeholder="Name"
              value={billingInfo.name}
              onChange={(e) =>
                  setBillingInfo({ ...billingInfo, name: e.target.value })
              }
              className="w-full p-2 border rounded"
              />
              <input
              type="email"
              placeholder="Email"
              value={billingInfo.email}
              onChange={(e) =>
                  setBillingInfo({ ...billingInfo, email: e.target.value })
              }
              className="w-full p-2 border rounded"
              />
              <input
              type="tel"
              placeholder="Phone"
              value={billingInfo.phone}
              onChange={(e) =>
                  setBillingInfo({ ...billingInfo, phone: e.target.value })
              }
              className="w-full p-2 border rounded"
              />
              <input
              type="text"
              placeholder="Address"
              value={billingInfo.address}
              onChange={(e) =>
                  setBillingInfo({ ...billingInfo, address: e.target.value })
              }
              className="w-full p-2 border rounded"
              />
          </form>

          <div className="flex gap-2 mb-4">
              {topupOptions.map((amount) => (
              <button
                  key={amount}
                  type="button"
                  className={`px-4 py-2 rounded ${
                  topupAmount === amount
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                  onClick={() => setTopupAmount(amount)}
              >
                  ₹{amount}
              </button>
              ))}
          </div>

          <input
              type="text"
              placeholder="Should be multiple of hundred"
              value={customAmount}
              onChange={handleCustomAmount}
              className="w-full p-2 border rounded mb-4"
          />

          <CheckoutButton
              amount={topupAmount}
              billingInfo={billingInfo}
              onSuccess={fetchWallet}
              disabled={!isFormValid}
          />
          </div>
        </div>}
        {openTransferCard && currentUser?.usertype === "Admin" && (
          <AdminWalletTransferCard onClose={() => setOpenTransferCard(false)} />
        )}
    </section>
  );
}

import { useState, useEffect } from "react";
import { supabase } from "../../supabase";
import toast from "react-hot-toast";

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface CheckoutButtonProps {
  amount: number;
  billingInfo?: {
    name: string;
    address: string;
    email: string;
    phone: string;
  };
  onSuccess?: () => void;
  disabled?: boolean;
}

export default function CheckoutButton({
  amount,
  billingInfo,
  onSuccess,
  disabled,
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  // Validate billing info
  useEffect(() => {
    if (!billingInfo) return;
    const { name, address, email, phone } = billingInfo;
    setIsFormValid(
      !!name && !!address && !!email && !!phone
    );
  }, [billingInfo]);

  const handleCheckout = async () => {
    if (!billingInfo || !isFormValid) return;

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.user) throw new Error("User not logged in");

      setLoading(true);

      const { data: user, error: userError } = await supabase
        .from("Users")
        .select("userid")
        .eq("auth_id", session.user.id)
        .maybeSingle();

      if (userError || !user) throw new Error("User not found");
      const userId = user.userid;

      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Razorpay-api",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
            "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY,
          },
          body: JSON.stringify({
            action: "create_order",
            amount: amount * 100,
            currency: "INR",
            user_id: userId,
            receipt: `receipt_${Date.now()}`,
          }),
        }
      );

      const order = await res.json();
      if (!order?.id) throw new Error("Failed to create order");

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "My Website",
        description: `Wallet Top-up ₹${amount}`,
        order_id: order.id,
        handler: async (response: RazorpayResponse) => {
          const verifyRes = await fetch(
            "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Razorpay-api",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`,
                "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY,
              },
              body: JSON.stringify({
                action: "verify_payment",
                ...response,
                user_id: userId,
                tran_amount: amount,
                billing_info: billingInfo,
              }),
            }
          );

          const verifyResult = await verifyRes.json();
          if (verifyResult.status === "success") {
            toast(`✅ Wallet topped up ₹${amount}!`);
            onSuccess?.();
          } else {
            toast.error("❌ Payment verification failed.");
          }
        },
        prefill: {
          name: billingInfo.name,
          email: billingInfo.email,
          contact: billingInfo.phone,
        },
        notes: {
          address: billingInfo.address,
        },
        theme: {
          color: "#3399cc",
        },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error("❌ Checkout error:", err);
      toast.error("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading || disabled || !isFormValid}
      className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 disabled:opacity-50"
    >
      {loading ? "Processing..." : `Pay ₹${amount}`}
    </button>
  );
}

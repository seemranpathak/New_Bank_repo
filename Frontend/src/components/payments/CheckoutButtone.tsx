import { useState } from "react";
import { supabase } from "../../supabase";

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

export default function CheckoutButtone() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    try {
        const {
                data: { session },
                error: sessionError,
              } = await supabase.auth.getSession();
      setLoading(true);

      // 🔹 Step 1: Create order via your Edge Function
      const res = await fetch(
        "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Razorpay-api",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.access_token}`,
            "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY, // keep secret in .env
          },
          body: JSON.stringify({
            action: "create_order",
            amount: 50000, // amount in paise (50000 = ₹500)
            currency: "INR",
            user_id: 1,
            receipt: "receipt_" + Date.now(),
          }),
        }
      );

      const order = await res.json();
      console.log("✅ Order created:", order);

      if (!order?.id) {
        throw new Error("Failed to create order");
      }

      // 🔹 Step 2: Setup Razorpay Checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Public key from .env
        amount: order.amount,
        currency: order.currency,
        name: "My Website",
        description: "Test Transaction",
        order_id: order.id, // <-- Required
        handler: function (response: RazorpayResponse) {
          console.log("✅ Payment Success:", response);

          // TODO: Call your backend again here to verify the payment signature
          // and update Transactions + Wallet tables.
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        notes: {
          address: "Customer Address",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("❌ Checkout error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 disabled:opacity-50"
    >
      {loading ? "Processing..." : "Pay ₹500"}
    </button>
  );
}

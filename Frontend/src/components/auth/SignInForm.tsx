import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { supabase } from "../../supabase";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import toast from "react-hot-toast";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || "/";

  // Check if already logged in
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) navigate(from, { replace: true });
    };
    getSession();

    // Listen to auth state changes
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate(from, { replace: true });
    });

    return () => listener.subscription.unsubscribe();
  }, [navigate, from]);

  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    // 1️⃣ Sign in with Supabase
    const { data: { user, session }, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (loginError || !user || !session) {
      toast.error("⚠️ Please enter correct credentials");
      setLoading(false);
      return;
    }

    const status = (user.user_metadata as any)?.status; // cast to any if TypeScript complains
    if (status === "archived") {
      toast.error("Account Deleted! Contact Admin.");
      await supabase.auth.signOut(); // optional: immediately sign out if session exists
      return;
    }

    // 2️⃣ Fetch user info from Users table
    const { data: userData, error: userError } = await supabase
      .from("Users")
      .select("userid, usertype, status")
      .eq("auth_id", user.id)
      .maybeSingle();

    if (userError || !userData) {
      toast.error("User not found in Users table");
      setLoading(false);
      return;
    }

    const numericUserId = userData.userid;

    // 3️⃣ Handle Relationship-Manager attendance row
    if (userData.usertype === "Relationship-Manager") {
      try {
        const res = await fetch(
          "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/User-Attendance",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ userid: numericUserId }),
          }
        );

        const result = await res.json();

        if (!res.ok) {
          console.error("RM Edge Function Error:", result.error);
        } else {
          console.log("RM Attendance Edge Function Response:", result);
        }
      } catch (edgeErr) {
        console.error("Failed to call RM attendance edge function:", edgeErr);
      }

      // Navigate RM to dashboard or home page
      navigate("/", { replace: true });
      // window.location.href = "/dashboard";

    } else if (userData.usertype === "Admin") {
      // 4️⃣ Admin flow: navigate to the original target page
      navigate(from, { replace: true });
    }
  } catch (err) {
    console.error("Login failed:", err);
    toast.error("Something went wrong during login. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="flex flex-col flex-1">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <h1 className="mb-5 font-semibold text-gray-800 text-2xl dark:text-white/90">
          Sign In
        </h1>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <Label>Email <span className="text-error-500">*</span></Label>
            <Input
              placeholder="info@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <Label>Password <span className="text-error-500">*</span></Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
              >
                {showPassword ? (
                  <EyeIcon className="fill-gray-500 size-5" />
                ) : (
                  <EyeCloseIcon className="fill-gray-500 size-5" />
                )}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Checkbox checked={isChecked} onChange={setIsChecked} />
              <span className="text-gray-700 dark:text-gray-400">Keep me logged in</span>
            </div>
            <Link to="/reset-password" className="text-sm text-blue-500 hover:text-blue-600">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 p-4 text-white font-semibold rounded-md"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-700 dark:text-gray-400">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:text-blue-600">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}




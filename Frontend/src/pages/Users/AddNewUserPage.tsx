import { useState, useEffect } from "react";
import Phase2UserProfile from "../../components/Users/Phase2UserProfile";
import { usePhaseContext } from "../../context/PhaseContext";
import { supabase } from "../../supabase";

const AddNewUserPage = () => {
  const { phase, setPhase, authId, setAuthId } = usePhaseContext();
  const [currentUserRole, setCurrentUserRole] = useState<string>("");

  // Fetch current logged-in user's role (from app_metadata)
  useEffect(() => {
    const fetchUserRole = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (!error && session?.user) {
        const role = session.user.app_metadata?.usertype || "Customer";
        setCurrentUserRole(role);
      }
    };
    fetchUserRole();
  }, []);

  // Load saved phase/authId on mount
  useEffect(() => {
    const savedPhase = Number(localStorage.getItem("phase")) || 1;
    const savedAuthId = localStorage.getItem("authId");
    if (savedPhase) setPhase(savedPhase);
    if (savedAuthId) setAuthId(savedAuthId);
  }, [setPhase, setAuthId]);

  // Persist phase & authId
  useEffect(() => {
    localStorage.setItem("phase", String(phase));
  }, [phase]);

  useEffect(() => {
    if (authId) localStorage.setItem("authId", authId);
  }, [authId]);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    usertype: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhase1Submit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.usertype) return alert("User-type is required");
    if (!formData.email) return alert("Email is required");
    if (!formData.password) return alert("Password is required");
    if (!formData.name) return alert("Name is required");

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;
      if (!session) throw new Error("You must be logged in as Admin or RM to create a user.");
      console.log("JWT token:", session.access_token);


      const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;
      // const EDGE_KEY = import.meta.env.VITE_EDGE_KEY;
      const res = await fetch(`${API_BASE_URL}/api/admin/create-user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`, // JWT for Supabase auth
          "x-edge-auth-key": import.meta.env.VITE_EDGE_KEY,
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          app_metadata: {
            usertype: formData.usertype,
          },
          user_metadata: {
            display_name: formData.name || "",
          },
        }),

      });
      console.log("Edge Key (Frontend):", import.meta.env.VITE_EDGE_KEY);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create user");

      console.log("✅ User created:", data);

      const newAuthId = data.user?.id;
      if (!newAuthId) throw new Error("Failed to retrieve user ID");
      setAuthId(newAuthId);
      setPhase(2);
    } catch (err) {
      console.error("❌ Error creating user:", (err as Error).message);
      alert((err as Error).message);
    }
  };


  return (
    <div className=" h-[100%] w-[100%] bg-white  shadow-lg rounded-3xl border p-6 overflow-hidden">
      <h3 className="text-4xl border-b pb-6 font-semibold text-indigo-600 pt-3">
        Add New User
      </h3>
      <div className="flex justify-center items-center h-[100%] p-5">
        {phase === 1 && (
          <form
            onSubmit={handlePhase1Submit}
            className="space-y-6  rounded-lg shadow-lg w-[40%] border"
          >
            <div className="bg-indigo-600  p-3 text-white rounded-t-lg">
            <h2 className="text-2xl font-bold ">Phase 1: Register New User</h2>
            </div>
            <div className="p-3 space-y-4">
              <div>
                <label htmlFor="email" className="text-lg font-semibold">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="border p-2 w-full rounded"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="text-lg font-semibold">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="border p-2 w-full rounded"
                  required
                />
              </div>

              <div>
                <label htmlFor="name" className="text-lg font-semibold">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Display Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="border p-2 w-full rounded"
                />
              </div>

              <div>
                <label htmlFor="usertype" className="text-lg font-semibold ">User Type</label>
                <select
                  id="usertype"
                  name="usertype"
                  value={formData.usertype}
                  onChange={handleChange}
                  className="border border-gray-300 p-2 w-full rounded"
                  required
                >
                  <option value="">Select User Type</option>
                  {/* Hide Admin option if current user is Relationship-Manager */}
                  {currentUserRole !== "Relationship-Manager" && (
                    <option value="Admin">Admin</option>
                  )}
                  <option value="Bank">Bank</option>
                  <option value="Relationship-Manager">Relationship-Manager</option>
                  <option value="Lawyer">Lawyer</option>
                  <option value="Customer">Customer</option>
                </select>
              </div>
            </div>


            <div className="w-[100%] flex justify-center pt-4">
              <button
                type="submit"
                className="bg-indigo-600 text-white w-full px-4 py-3 rounded-b-lg text-lg hover:bg-indigo-700"
              >
                Add User
              </button>
            </div>
          </form>
        )}

        {phase === 2 && authId && (
          <Phase2UserProfile
            currentUserRole={currentUserRole}
            authId={authId}
            onComplete={() => {
              setPhase(1);
              setAuthId("");
              localStorage.removeItem("phase");
              localStorage.removeItem("authId");
            }}
          />
        )}
      </div>
    </div>
  );
};

export default AddNewUserPage;

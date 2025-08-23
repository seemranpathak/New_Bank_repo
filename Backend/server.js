// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();



dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

const allowedOrigins = [
  "http://localhost:5173",
  "https://plj-portal-main.netlify.app"
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));
app.use(express.json());

// --- Supabase client with Service Role Key ---
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // must be service role key
);

// --- Test route ---
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Express!" });
});

// --- Admin create user route ---
app.post("/api/admin/create-user", async (req, res) => {
  const { email, password, user_metadata } = req.body;
  try {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata
    });

    if (error) return res.status(400).json({ error: error.message });
    res.json(data);
  } catch (err) {
    console.error("❌ Server error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// --- Update admin user info (by internal id) ---
app.put("/api/admin/update-user/:id", async (req, res) => {
  const { id } = req.params;
  const { full_name, role, phone } = req.body;

  try {
    const { data, error } = await supabase
      .from("Users") // match table name exactly
      .update({ full_name, role, phone })
      .eq("userid", id); // or .eq("id", id) if that's the column

    if (error) return res.status(400).json({ error: error.message });
    res.json(data);
  } catch (err) {
    console.error("❌ Server error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// --- NEW: Update profile (populate row with actual values) ---
app.put("/api/update-user/:authId", async (req, res) => {
  const { authId } = req.params;
  const {
    usertype,
    companyname,
    companyzone,
    companybranch,
    mobile1,
    add1,
    add2,
    state,
    city,
    pincode,
    gender,
    dob,
  } = req.body;

  try {
    const { data, error } = await supabase
      .from("Users") // case-sensitive
      .update({
        usertype,
        companyname: companyname || null,
        companyzone: companyzone || null,
        companybranch: companybranch || null,
        mobile1,
        add1,
        add2: add2 || null,
        state,
        city,
        pincode: pincode ? Number(pincode) : null,
        gender,
        dob
      })
      .eq("auth_id", authId);

    if (error) {
      console.error("Supabase update error:", error);
      return res.status(400).json({ error: error.message });
    }

    res.status(200).json({ message: "User updated successfully", data });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

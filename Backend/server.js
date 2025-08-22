// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true
}));
app.use(express.json());

// Supabase client with Service Role Key
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // ⚡ must be service role key, not anon
);

// Test route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Express!" });
});

// Admin create user route
app.post("/api/admin/create-user", async (req, res) => {
  const { email, password, user_metadata } = req.body;  // ✅ pull the whole object

  try {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata   // ✅ forward exactly what frontend sends
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }
    res.json(data);
  } catch (err) {
    console.error("❌ Server error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

// Update user info (Admin action)
app.put("/api/admin/update-user/:id", async (req, res) => {
  const { id } = req.params;
  const { full_name, role, phone } = req.body;

  try {
    const { data, error } = await supabase
      .from("users")
      .update({ full_name, role, phone })
      .eq("id", id);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (err) {
    console.error("❌ Server error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


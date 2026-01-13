import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("tenant");

  const signup = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: role, // 👈 IMPORTANT
        },
      },
    });

    if (error) return alert(error.message);

    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Signup</h2>

        <input
          type="email"
          placeholder="Your email"
          className="w-full mb-3 p-3 border rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Choose a password"
          className="w-full mb-3 p-3 border rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="mb-4">
          <label className="mr-3 font-medium">Role:</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="owner">Owner</option>
            <option value="tenant">Tenant</option>
          </select>
        </div>

        <button
          onClick={signup}
          className="w-full bg-black text-white py-2 rounded"
        >
          Signup
        </button>
      </div>
    </div>
  );
}

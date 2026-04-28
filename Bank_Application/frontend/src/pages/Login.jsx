import { useState } from "react";
import { motion } from "framer-motion";
import API from "../services/api";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data);
      window.location.href = "/dashboard";
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    
    <div className="h-screen w-full flex">

      {/* LEFT SIDE (Illustration / Branding) */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 items-center justify-center text-white p-10">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold mb-4">Smart Banking 💳</h1>
          <p className="text-lg opacity-80">
            Manage your money, track transactions, and transfer funds securely.
          </p>

          {/* Floating animation */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="mt-10 text-6xl"
          >
            💰
          </motion.div>
        </motion.div>
      </div>

      {/* RIGHT SIDE (Login Card) */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100">

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="backdrop-blur-md bg-white/70 p-8 rounded-2xl shadow-2xl w-96"
        >

          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Welcome Back 👋
          </h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-6 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            onChange={(e) => setPassword(e.target.value)}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-3 rounded-lg shadow-lg"
          >
            Login
          </motion.button>

          <p className="text-center mt-4 text-sm text-gray-600">
            Don’t have an account?{" "}
            <span
              className="text-purple-600 cursor-pointer hover:underline"
              onClick={() => window.location.href = "/register"}
            >
              Register
            </span>
          </p>

        </motion.div>
      </div>
    </div>
  );
}
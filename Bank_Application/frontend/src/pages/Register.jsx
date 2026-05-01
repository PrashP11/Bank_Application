import { useState } from "react";
import { motion } from "framer-motion";
import API from "../services/api";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import toast from "react-hot-toast";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔹 Password strength
  const getStrength = () => {
    const pass = form.password;
    if (pass.length > 8 && /[A-Z]/.test(pass) && /\d/.test(pass)) return "Strong";
    if (pass.length >= 6) return "Medium";
    return "Weak";
  };

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      return toast.error("All fields are required");
    }

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      setLoading(true);

      await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: "CUSTOMER"
      });

      toast.success("Registration successful 🎉");
      window.location.href = "/";

    } catch (err) {
      console.error(err);
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 items-center justify-center text-white p-10">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold mb-4">
            Smart Banking Starts Here 🚀
          </h1>

          <p className="text-lg opacity-80">
            Track. Save. Grow. All in one place.
          </p>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="mt-10 text-7xl"
          >
            💳
          </motion.div>
        </motion.div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100">

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-2xl shadow-2xl w-96"
        >

          <h2 className="text-3xl font-bold text-center mb-6">
            Create Account
          </h2>

          {/* NAME */}
          <div className="relative mb-4">
            <User className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          {/* EMAIL */}
          <div className="relative mb-4">
            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          {/* PASSWORD */}
          <div className="relative mb-2">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />

            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              className="w-full pl-10 pr-10 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <div
              className="absolute right-3 top-3 cursor-pointer"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          </div>

          {/* PASSWORD STRENGTH */}
          <p className={`text-sm mb-3 ${
            getStrength() === "Strong"
              ? "text-green-600"
              : getStrength() === "Medium"
              ? "text-yellow-500"
              : "text-red-500"
          }`}>
            Strength: {getStrength()}
          </p>

          {/* CONFIRM PASSWORD */}
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full mb-6 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            onClick={handleRegister}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-3 rounded-lg shadow-lg"
          >
            {loading ? "Creating Account..." : "Register"}
          </motion.button>

          {/* LOGIN LINK */}
          <p className="text-center mt-4 text-sm text-gray-600">
            Already have an account?{" "}
            <span
              className="text-indigo-600 cursor-pointer hover:underline"
              onClick={() => window.location.href = "/"}
            >
              Login
            </span>
          </p>

        </motion.div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // ---------------- VALIDATION ----------------
  const validate = () => {
    let valid = true;

    const newErrors = {
      email: "",
      password: "",
    };

    // EMAIL
    if (!email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
    ) {
      newErrors.email = "Enter a valid email address";
      valid = false;
    }

    // PASSWORD
    if (!password.trim()) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  // ---------------- LOGIN ----------------
  const handleLogin = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data);

      toast.success("Login successful");

      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1000);

    } catch (err) {
      console.error(err);

      if (err.response?.status === 403) {
        toast.error("Invalid email or password");
      } else if (err.response?.status === 404) {
        toast.error("User account not found");
      } else if (!err.response) {
        toast.error("Server not reachable");
      } else {
        toast.error("Login failed");
      }

    } finally {
      setLoading(false);
    }
  };

  // ---------------- ENTER KEY SUPPORT ----------------
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-gray-100 dark:bg-gray-950 relative overflow-hidden">

      {/* GLOBAL GLOW EFFECTS */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-pink-500/20 rounded-full blur-3xl"></div>

      <div className="absolute top-[40%] left-[45%] w-[250px] h-[250px] bg-purple-500/10 rounded-full blur-3xl"></div>

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 items-center justify-center text-white p-12 relative overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.45)]">

        {/* Animated Glow Circles */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="absolute w-80 h-80 bg-indigo-400/20 rounded-full -top-20 -left-20 blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
          className="absolute w-80 h-80 bg-pink-400/20 rounded-full bottom-0 right-0 blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center relative z-10"
        >
          <h1 className="text-5xl font-bold mb-5 leading-tight drop-shadow-[0_0_25px_rgba(255,255,255,0.35)]">
            Smart Banking
          </h1>

          <p className="text-lg opacity-90 max-w-md mx-auto leading-relaxed">
            Securely manage your finances, monitor analytics,
            transfer funds instantly, and experience premium
            digital banking.
          </p>

          {/* FLOATING ICON */}
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="mt-12 text-7xl drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]"
          >
            💳
          </motion.div>

          {/* FEATURES */}
          <div className="mt-12 grid grid-cols-2 gap-4 text-sm">

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:scale-105 transition-all duration-300">
              🔒 Secure Authentication
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:scale-105 transition-all duration-300">
              📊 Analytics Dashboard
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:scale-105 transition-all duration-300">
              ⚡ Instant Transfers
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.08)] hover:scale-105 transition-all duration-300">
              🌙 Premium UI Experience
            </div>

          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="
            w-full
            max-w-md
            bg-white/80
            dark:bg-gray-900/90
            backdrop-blur-xl
            border
            border-white/20
            shadow-2xl
            rounded-3xl
            p-8
            relative
            overflow-hidden
            before:absolute
            before:inset-0
            before:bg-white/5
            before:rounded-3xl
            before:pointer-events-none
            shadow-[0_0_40px_rgba(99,102,241,0.35)]
          "
        >

          {/* CARD INNER GLOW */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-pink-500/10 pointer-events-none"></div>

          {/* HEADER */}
          <div className="text-center mb-8 relative z-10">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]">
              Welcome Back 👋
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Login to continue your banking journey
            </p>
          </div>

          {/* EMAIL */}
          <div className="mb-5 relative z-10">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Email Address
            </label>

            <div className="relative mt-2">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onKeyDown={handleKeyDown}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors({ ...errors, email: "" });
                }}
                className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-white dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 transition-all duration-300 focus:shadow-[0_0_15px_rgba(99,102,241,0.45)]
                ${
                  errors.email
                    ? "border-red-500 focus:ring-red-300"
                    : "border-gray-300 focus:ring-indigo-400"
                }`}
              />
            </div>

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="mb-6 relative z-10">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>

            <div className="relative mt-2">
              <Lock
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onKeyDown={handleKeyDown}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors({ ...errors, password: "" });
                }}
                className={`w-full pl-10 pr-12 py-3 rounded-xl border bg-white dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 transition-all duration-300 focus:shadow-[0_0_15px_rgba(168,85,247,0.45)]
                ${
                  errors.password
                    ? "border-red-500 focus:ring-red-300"
                    : "border-gray-300 focus:ring-indigo-400"
                }`}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-500 transition-all"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* REMEMBER / FORGOT */}
          <div className="flex justify-between items-center mb-6 text-sm relative z-10">

            <label className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <input type="checkbox" />
              Remember me
            </label>

            <button className="text-indigo-600 hover:text-pink-500 hover:underline transition-all">
              Forgot Password?
            </button>

          </div>

          {/* LOGIN BUTTON */}
          <motion.button
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.97,
            }}
            disabled={loading}
            onClick={handleLogin}
            className={`w-full py-3 rounded-xl text-white font-semibold shadow-lg transition-all duration-300 relative z-10
              ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.65)]"
              }`}
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>

          {/* REGISTER */}
          <p className="text-center mt-6 text-sm text-gray-600 dark:text-gray-400 relative z-10">
            Don’t have an account?{" "}

            <span
              className="text-indigo-600 cursor-pointer hover:text-pink-500 hover:underline font-medium transition-all"
              onClick={() =>
                (window.location.href = "/register")
              }
            >
              Register
            </span>

          </p>

        </motion.div>
      </div>
    </div>
  );
}
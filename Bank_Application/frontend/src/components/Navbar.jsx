import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ArrowLeftRight,
  LogOut,
  User,
  Settings,
  Moon,
  Sun
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const dropdownRef = useRef();

  // Handle dark mode
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const tabs = [
    { name: "Dashboard", path: "/dashboard", icon: <Home size={18} /> },
    { name: "Transactions", path: "/transactions", icon: <ArrowLeftRight size={18} /> },
  ];

  return (
    <div
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg shadow-md"
          : "bg-white/50 dark:bg-gray-900/50 backdrop-blur-md"
      }`}
    >
      <div className="w-full flex justify-between items-center px-8 lg:px-12 py-3">

        {/* LOGO */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-transparent bg-clip-text cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          BankApp 💳
        </motion.div>

        {/* NAV LINKS */}
        <div className="flex items-center gap-6 relative">

          {tabs.map((tab) => {
            const isActive = location.pathname.startsWith(tab.path);

            return (
              <Link key={tab.path} to={tab.path} className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg z-10 relative ${
                    isActive
                      ? "text-indigo-700 dark:text-indigo-400"
                      : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {tab.icon}
                  {tab.name}
                </motion.div>

                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-indigo-100 dark:bg-indigo-900 rounded-lg"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
              </Link>
            );
          })}

          {/* DARK MODE TOGGLE */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:scale-105 transition"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* PROFILE */}
          <div className="relative" ref={dropdownRef}>
            <motion.div
              whileHover={{ scale: 1.1 }}
              onClick={() => setOpenMenu(!openMenu)}
              className="w-9 h-9 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full flex items-center justify-center cursor-pointer shadow"
            >
              <User size={18} />
            </motion.div>

            {/* DROPDOWN */}
            {openMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border dark:border-gray-700"
              >

                <button
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-xl"
                >
                  <User size={16} />
                  Profile
                </button>

                <button
                  onClick={() => navigate("/settings")}
                  className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Settings size={16} />
                  Settings
                </button>

                <button
                  onClick={logout}
                  className="flex items-center gap-2 w-full px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded-b-xl"
                >
                  <LogOut size={16} />
                  Logout
                </button>

              </motion.div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
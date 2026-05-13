import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  ArrowLeftRight,
  LogOut,
  User,
  Settings,
  Moon,
  Sun,
  Bell,
  CreditCard,
  Menu,
  X,
  ShieldCheck
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const dropdownRef = useRef();

  // DARK MODE
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  // SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const tabs = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <Home size={18} />
    },
    {
      name: "Transactions",
      path: "/transactions",
      icon: <ArrowLeftRight size={18} />
    },
    {
      name: "Accounts",
      path: "/accounts",
      icon: <CreditCard size={18} />
    }
  ];

  return (
    <>
      <div
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/75 dark:bg-gray-950/70 backdrop-blur-xl shadow-lg border-gray-200 dark:border-gray-800"
            : "bg-white/50 dark:bg-gray-950/40 backdrop-blur-md border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex justify-between items-center h-16">

            {/* LOGO */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  BankSphere
                </h1>

                <p className="text-xs text-gray-500 dark:text-gray-400 -mt-1">
                  Smart Digital Banking
                </p>
              </div>
            </motion.div>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex items-center gap-3">

              {/* NAV LINKS */}
              <div className="flex items-center gap-2 bg-gray-100/80 dark:bg-gray-900/70 p-1 rounded-2xl border border-gray-200 dark:border-gray-800">

                {tabs.map((tab) => {
                  const isActive =
                    location.pathname.startsWith(tab.path);

                  return (
                    <Link
                      key={tab.path}
                      to={tab.path}
                      className="relative"
                    >
                      <motion.div
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          isActive
                            ? "text-indigo-700 dark:text-indigo-300"
                            : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white"
                        }`}
                      >
                        {tab.icon}
                        {tab.name}
                      </motion.div>

                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute inset-0 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-indigo-100 dark:border-gray-700"
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 28
                          }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* NOTIFICATION */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200"
              >
                <Bell size={18} />

                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
              </motion.button>

              {/* THEME TOGGLE */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setDark(!dark)}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-white"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </motion.button>

              {/* PROFILE */}
              <div className="relative" ref={dropdownRef}>
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setOpenMenu(!openMenu)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                    <User size={16} />
                  </div>

                  <div className="pr-2">
                    <p className="text-xs font-semibold">
                      My Account
                    </p>
                  </div>
                </motion.div>

                {/* DROPDOWN */}
                <AnimatePresence>
                  {openMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl"
                    >
                      <div className="p-4 border-b border-gray-100 dark:border-gray-800">
                        <p className="font-semibold text-gray-800 dark:text-white">
                          Welcome Back 👋
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          Secure Banking Portal
                        </p>
                      </div>

                      <button
                        onClick={() => navigate("/profile")}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                      >
                        <User size={16} />
                        Profile
                      </button>

                      <button
                        onClick={() => navigate("/settings")}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                      >
                        <Settings size={16} />
                        Settings
                      </button>

                      <button
                        onClick={logout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
            >
              {mobileOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="md:hidden bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-lg"
          >
            <div className="px-5 py-4 flex flex-col gap-2">

              {tabs.map((tab) => {
                const isActive =
                  location.pathname.startsWith(tab.path);

                return (
                  <Link
                    key={tab.path}
                    to={tab.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                      isActive
                        ? "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300"
                        : "hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-200"
                    }`}
                  >
                    {tab.icon}
                    {tab.name}
                  </Link>
                );
              })}

              <button
                onClick={() => {
                  setDark(!dark);
                  setMobileOpen(false);
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-200"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
                Toggle Theme
              </button>

              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
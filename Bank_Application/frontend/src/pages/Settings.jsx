import { useState } from "react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

export default function Settings() {

  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsAlerts: false,
    twoFactorAuth: false,
    autoLogout: true,
    language: "English",
    currency: "INR",
    biometric: false,
    marketingEmails: false,
  });

  const toggle = (key) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />

      <div className="p-6 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            relative overflow-hidden
            w-full max-w-md
            bg-white/80 dark:bg-gray-800/70
            backdrop-blur-xl
            border border-gray-200 dark:border-gray-700
            rounded-2xl
            shadow-2xl
            p-6
          "
        >

          {/* GLOW EFFECTS */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full"></div>

          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>

          {/* HEADER */}
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white relative z-10">
            Settings
          </h2>

          {/* TOGGLE SETTINGS */}
          <div className="space-y-4 relative z-10">
            {[
              {
                key: "emailNotifications",
                label: "Email Notifications",
              },
              {
                key: "smsAlerts",
                label: "SMS Alerts",
              },
              {
                key: "twoFactorAuth",
                label: "Two-Factor Authentication",
              },
              {
                key: "autoLogout",
                label: "Auto Logout",
              },
              {
                key: "biometric",
                label: "Biometric Login",
              },
              {
                key: "marketingEmails",
                label: "Marketing Emails",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="
                  flex justify-between items-center
                  p-3 rounded-xl
                  bg-gray-50 dark:bg-gray-900/60
                  border border-gray-200 dark:border-gray-700
                "
              >
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {item.label}
                </span>

                <button
                  onClick={() => toggle(item.key)}
                  className={`
                    px-4 py-1 rounded-full
                    text-sm font-semibold
                    transition-all duration-300
                    ${
                      settings[item.key]
                        ? "bg-green-500 text-white shadow-lg shadow-green-500/30"
                        : "bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    }
                  `}
                >
                  {settings[item.key] ? "ON" : "OFF"}
                </button>
              </div>
            ))}
          </div>

          {/* LANGUAGE */}
          <div className="mt-6 relative z-10">
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              Language
            </label>

            <select
              className="
                w-full p-3 rounded-xl
                bg-gray-50 dark:bg-gray-900
                border border-gray-300 dark:border-gray-700
                text-gray-900 dark:text-white
                focus:ring-2 focus:ring-indigo-500
                outline-none
              "
              value={settings.language}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  language: e.target.value,
                })
              }
            >
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>

          {/* CURRENCY */}
          <div className="mt-4 relative z-10">
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              Currency
            </label>

            <select
              className="
                w-full p-3 rounded-xl
                bg-gray-50 dark:bg-gray-900
                border border-gray-300 dark:border-gray-700
                text-gray-900 dark:text-white
                focus:ring-2 focus:ring-indigo-500
                outline-none
              "
              value={settings.currency}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  currency: e.target.value,
                })
              }
            >
              <option>INR</option>
              <option>USD</option>
            </select>
          </div>

          {/* SAVE BUTTON */}
          <button
            className="
              mt-6 w-full p-3 rounded-xl
              bg-indigo-600 hover:bg-indigo-700
              text-white font-semibold
              shadow-lg shadow-indigo-500/30
              transition-all duration-300
              relative z-10
            "
          >
            Save Settings
          </button>
        </motion.div>
      </div>
    </div>
  );
}
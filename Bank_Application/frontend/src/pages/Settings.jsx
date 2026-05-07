import { useState } from "react";
import Navbar from "../components/Navbar";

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
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
      <Navbar />

      <div className="p-6 flex justify-center">
        <div className="bg-white dark:bg-gray-800 w-full max-w-md p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold mb-6 text-center dark:text-white">
            Settings
          </h2>

          {/* TOGGLE SETTINGS */}
          {[
            { key: "emailNotifications", label: "Email Notifications" },
            { key: "smsAlerts", label: "SMS Alerts" },
            { key: "twoFactorAuth", label: "Two-Factor Authentication" },
            { key: "autoLogout", label: "Auto Logout" },
            { key: "biometric", label: "Biometric Login" },
            { key: "marketingEmails", label: "Marketing Emails" }
          ].map((item) => (
            <div key={item.key} className="flex justify-between mb-4">
              <span className="dark:text-white">{item.label}</span>

              <button
                onClick={() => toggle(item.key)}
                className={`px-3 py-1 rounded ${
                  settings[item.key]
                    ? "bg-green-500 text-white"
                    : "bg-gray-300"
                }`}
              >
                {settings[item.key] ? "ON" : "OFF"}
              </button>
            </div>
          ))}

          {/* SELECT OPTIONS */}
          <div className="mb-4">
            <label className="dark:text-white">Language</label>
            <select
              className="w-full p-2 border rounded mt-1"
              value={settings.language}
              onChange={(e) =>
                setSettings({ ...settings, language: e.target.value })
              }
            >
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>

          <div>
            <label className="dark:text-white">Currency</label>
            <select
              className="w-full p-2 border rounded mt-1"
              value={settings.currency}
              onChange={(e) =>
                setSettings({ ...settings, currency: e.target.value })
              }
            >
              <option>INR</option>
              <option>USD</option>
            </select>
          </div>

        </div>
      </div>
    </div>
  );
}
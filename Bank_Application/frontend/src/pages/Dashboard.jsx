import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { CreditCard, Wallet, TrendingUp } from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const navigate = useNavigate();

  // Modal + form state
  const [showModal, setShowModal] = useState(false);
  const [accountType, setAccountType] = useState("SAVINGS");
  const [initialBalance, setInitialBalance] = useState("");

  useEffect(() => {
    fetchAccounts();
  }, []);

  const getTotalBalance = () => {
    return accounts.reduce((sum, acc) => sum + acc.balance, 0);
  };

  const fetchAccounts = async () => {
    try {
      const res = await API.get("/accounts");
      setAccounts(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load accounts");
    }
  };

  // Create account
  const createAccount = async () => {
    if (!initialBalance) return alert("Enter initial balance");

    await API.post("/accounts", {
      accountType,
      initialBalance,
    });

    setShowModal(false);
    setInitialBalance("");
    fetchAccounts();
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-950 min-h-screen relative overflow-hidden">

      {/* GLOBAL GLOW BACKGROUND */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-indigo-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-pink-500/20 rounded-full blur-3xl"></div>

      <div className="absolute top-[40%] left-[40%] w-[250px] h-[250px] bg-purple-500/10 rounded-full blur-3xl"></div>

      <Navbar />

      {/* HEADER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white p-8 shadow-[0_0_40px_rgba(99,102,241,0.4)]">

        {/* HEADER GLOW */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-white/10 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
          className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-pink-400/20 rounded-full blur-3xl"
        />

        <div className="relative z-10">
          <h1 className="text-4xl font-bold drop-shadow-[0_0_15px_rgba(255,255,255,0.35)]">
            My Dashboard
          </h1>

          <p className="opacity-90 mt-2 text-lg">
            Manage your accounts and transactions
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="p-6 relative z-10">

        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
            My Accounts
          </h2>

          {/* CREATE ACCOUNT BUTTON */}
          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={() => setShowModal(true)}
            className="
              bg-gradient-to-r
              from-indigo-500
              via-purple-500
              to-pink-500
              text-white
              px-5
              py-3
              rounded-xl
              shadow-lg
              hover:shadow-[0_0_30px_rgba(168,85,247,0.6)]
              transition-all
              duration-300
            "
          >
            + Create Account
          </motion.button>
        </div>

        {/* TOP CARDS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid md:grid-cols-2 gap-6 mb-8"
        >

          {/* TOTAL BALANCE CARD */}
          <motion.div
            whileHover={{
              scale: 1.02,
            }}
            className="
              relative
              overflow-hidden
              bg-gradient-to-r
              from-green-500
              to-emerald-600
              text-white
              p-6
              rounded-3xl
              shadow-[0_0_35px_rgba(16,185,129,0.35)]
            "
          >

            {/* CARD GLOW */}
            <div className="absolute top-[-60px] right-[-60px] w-[180px] h-[180px] bg-white/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-center">

                <div>
                  <h3 className="text-sm opacity-80">
                    Total Balance
                  </h3>

                  <p className="text-4xl font-bold mt-3">
                    ₹ {getTotalBalance()}
                  </p>
                </div>

                <Wallet
                  size={45}
                  className="drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                />
              </div>
            </div>
          </motion.div>

          {/* CHART CARD */}
          <motion.div
            whileHover={{
              scale: 1.02,
            }}
            className="
              bg-white/80
              dark:bg-gray-900/80
              backdrop-blur-xl
              border
              border-white/20
              p-6
              rounded-3xl
              shadow-[0_0_30px_rgba(99,102,241,0.15)]
              relative
              overflow-hidden
            "
          >

            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-pink-500/5 pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                  Accounts Overview
                </h3>

                <TrendingUp className="text-indigo-500" />
              </div>

              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={accounts}>
                  <XAxis dataKey="accountNumber" hide />

                  <YAxis />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "none",
                    }}
                  />

                  <Bar
                    dataKey="balance"
                    fill="#8b5cf6"
                    radius={[10, 10, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </motion.div>

        {/* ACCOUNTS GRID */}
        <div className="grid md:grid-cols-3 gap-6">

          {accounts.length === 0 && (
            <div className="
              bg-white/70
              dark:bg-gray-900/70
              backdrop-blur-xl
              border
              border-white/20
              p-6
              rounded-2xl
              text-gray-700
              dark:text-gray-300
            ">
              No accounts found. Create one!
            </div>
          )}

          {accounts.map((acc, index) => (
            <motion.div
              key={acc.id}
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
              }}
              whileHover={{
                scale: 1.04,
                y: -5,
              }}
              onClick={() =>
                navigate(`/accounts/${acc.accountNumber}`)
              }
              className="
                cursor-pointer
                rounded-3xl
                p-6
                text-white
                shadow-xl
                relative
                overflow-hidden
                bg-gradient-to-br
                from-indigo-500
                via-purple-500
                to-pink-500
                hover:shadow-[0_0_35px_rgba(168,85,247,0.55)]
                transition-all
                duration-300
              "
            >

              {/* CARD GLOW */}
              <div className="absolute top-[-70px] right-[-70px] w-[180px] h-[180px] bg-white/10 rounded-full blur-3xl"></div>

              <div className="relative z-10">

                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-lg font-semibold">
                    {acc.accountNumber}
                  </h3>

                  {/* ACCOUNT TYPE BADGE */}
                  <span className="text-xs bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    {acc.accountType}
                  </span>
                </div>

                <p className="text-sm opacity-80">
                  Available Balance
                </p>

                <div className="flex justify-between items-center mt-2">
                  <p className="text-3xl font-bold">
                    ₹ {acc.balance}
                  </p>

                  <CreditCard
                    size={34}
                    className="drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                  />
                </div>

                <div className="mt-6 text-sm opacity-90">
                  Click to view details →
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CREATE ACCOUNT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="
              bg-white/90
              dark:bg-gray-900/90
              backdrop-blur-2xl
              border
              border-white/20
              p-8
              rounded-3xl
              shadow-[0_0_40px_rgba(99,102,241,0.35)]
              w-96
              relative
              overflow-hidden
            "
          >

            {/* MODAL GLOW */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-pink-500/10 pointer-events-none"></div>

            <div className="relative z-10">

              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                Create Account
              </h2>

              {/* ACCOUNT TYPE */}
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                className="
                  w-full
                  mb-4
                  p-3
                  border
                  rounded-xl
                  bg-white
                  dark:bg-gray-800
                  dark:text-white
                  focus:outline-none
                  focus:ring-2
                  focus:ring-indigo-400
                  focus:shadow-[0_0_15px_rgba(99,102,241,0.4)]
                "
              >
                <option value="SAVINGS">Savings</option>
                <option value="CURRENT">Current</option>
              </select>

              {/* INITIAL BALANCE */}
              <input
                type="number"
                placeholder="Initial Balance"
                value={initialBalance}
                onChange={(e) =>
                  setInitialBalance(e.target.value)
                }
                className="
                  w-full
                  mb-6
                  p-3
                  border
                  rounded-xl
                  bg-white
                  dark:bg-gray-800
                  dark:text-white
                  focus:outline-none
                  focus:ring-2
                  focus:ring-purple-400
                  focus:shadow-[0_0_15px_rgba(168,85,247,0.4)]
                "
              />

              {/* BUTTONS */}
              <div className="flex justify-end gap-3">

                <button
                  onClick={() => setShowModal(false)}
                  className="
                    px-5
                    py-2
                    border
                    rounded-xl
                    hover:bg-gray-100
                    dark:hover:bg-gray-800
                    transition-all
                  "
                >
                  Cancel
                </button>

                <motion.button
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  onClick={createAccount}
                  className="
                    bg-gradient-to-r
                    from-indigo-600
                    via-purple-600
                    to-pink-500
                    text-white
                    px-5
                    py-2
                    rounded-xl
                    hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]
                    transition-all
                  "
                >
                  Create
                </motion.button>

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
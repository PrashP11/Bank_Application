import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { CreditCard } from "lucide-react";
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

  // ✅ Create account (called from modal)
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
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {/* HEADER */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold">My Dashboard</h1>
        <p className="opacity-80">Manage your accounts and transactions</p>
      </div>

      {/* MAIN CONTENT */}
      <div className="p-6">
        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">My Accounts</h2>

          {/* FIXED BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-lg shadow-md"
          >
            + Create Account
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid md:grid-cols-2 gap-6 mb-6"
        >
          {/* TOTAL BALANCE CARD */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-2xl shadow">
            <h3 className="text-sm opacity-80">Total Balance</h3>
            <p className="text-3xl font-bold mt-2">₹ {getTotalBalance()}</p>
          </div>

          {/* ACCOUNTS BAR CHART */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-sm font-semibold mb-4">Accounts Overview</h3>

            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={accounts}>
                <XAxis dataKey="accountNumber" hide />
                <YAxis />
                <Tooltip />

                <Bar dataKey="balance" fill="#6366f1" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ACCOUNTS GRID */}
        <div className="grid md:grid-cols-3 gap-6">
          {accounts.length === 0 && (
            <p className="text-gray-600">No accounts found. Create one!</p>
          )}

          {accounts.map((acc, index) => (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => navigate(`/accounts/${acc.accountNumber}`)}
              className="cursor-pointer rounded-2xl p-5 text-white shadow-lg
                 bg-gradient-to-br from-indigo-500 to-purple-500"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{acc.accountNumber}</h3>

                {/* ACCOUNT TYPE BADGE */}
                <span className="text-xs bg-white/20 px-2 py-1 rounded">
                  {acc.accountType}
                </span>
              </div>

              <p className="text-sm opacity-80">Available Balance</p>
              <CreditCard size={28} />

              <p className="text-2xl font-bold mt-1">₹ {acc.balance}</p>

              <div className="mt-4 text-sm opacity-80">
                Click to view details →
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODAL (ADD HERE AT END) */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Create Account</h2>

            {/* ACCOUNT TYPE */}
            <select
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="w-full mb-4 p-3 border rounded-lg"
            >
              <option value="SAVINGS">Savings</option>
              <option value="CURRENT">Current</option>
            </select>

            {/* INITIAL BALANCE */}
            <input
              type="number"
              placeholder="Initial Balance"
              value={initialBalance}
              onChange={(e) => setInitialBalance(e.target.value)}
              className="w-full mb-4 p-3 border rounded-lg"
            />

            {/* BUTTONS */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={createAccount}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

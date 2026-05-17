import { useState } from "react";
import { motion } from "framer-motion";
import API from "../services/api";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

export default function Transactions() {
  const [activeTab, setActiveTab] = useState("DEPOSIT");

  const [fromAccount, setFromAccount] = useState("");
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");

  const [loading, setLoading] = useState(false);

  const resetFields = () => {
    setAmount("");
    setToAccount("");
  };

  const deposit = async () => {
    if (!fromAccount || !amount) return toast.error("Fill all fields");

    try {
      setLoading(true);
      await API.post(
        `/transactions/deposit?accountNumber=${fromAccount}&amount=${amount}`
      );

      toast.success("Deposit successful 🎉");
      resetFields();
    } catch (err) {
      toast.error(err.response?.data?.message || "Deposit failed");
    } finally {
      setLoading(false);
    }
  };

  const withdraw = async () => {
    if (!fromAccount || !amount) return toast.error("Fill all fields");

    try {
      setLoading(true);
      await API.post(
        `/transactions/withdraw?accountNumber=${fromAccount}&amount=${amount}`
      );

      toast.success("Withdraw successful 💸");
      resetFields();
    } catch (err) {
      toast.error(err.response?.data?.message || "Withdraw failed");
    } finally {
      setLoading(false);
    }
  };

  const transfer = async () => {
    if (!fromAccount || !toAccount || !amount)
      return toast.error("Fill all fields");

    try {
      setLoading(true);
      await API.post(
        `/transactions/transfer?fromAcc=${fromAccount}&toAcc=${toAccount}&amount=${amount}`
      );

      toast.success("Transfer successful 🚀");
      resetFields();
    } catch (err) {
      toast.error(err.response?.data?.message || "Transfer failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />

      {/* HEADER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 shadow-lg">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>

        <h1 className="text-3xl font-bold">Transactions</h1>
        <p className="opacity-80">Manage your money easily</p>
      </div>

      {/* CARD CONTAINER */}
      <div className="flex justify-center mt-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            relative w-full max-w-lg p-8 rounded-2xl shadow-2xl
            bg-white/80 dark:bg-gray-800/70
            backdrop-blur-xl
            border border-gray-200 dark:border-gray-700
            overflow-hidden
          "
        >
          {/* glow blobs */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>

          {/* TABS */}
          <div className="flex gap-2 mb-6 p-1 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
            {["DEPOSIT", "WITHDRAW", "TRANSFER"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                disabled={loading}
                className={`
                  w-full py-2 rounded-lg font-semibold transition-all duration-300
                  ${
                    activeTab === tab
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }
                `}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* FORM */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* FROM ACCOUNT */}
            <input
              type="text"
              placeholder="Account Number"
              value={fromAccount}
              onChange={(e) => setFromAccount(e.target.value)}
              disabled={loading}
              className="
                w-full p-3 rounded-lg
                bg-gray-50 dark:bg-gray-900
                border border-gray-300 dark:border-gray-700
                focus:ring-2 focus:ring-indigo-500 outline-none
                disabled:opacity-50
              "
            />

            {/* TO ACCOUNT */}
            {activeTab === "TRANSFER" && (
              <input
                type="text"
                placeholder="Target Account"
                value={toAccount}
                onChange={(e) => setToAccount(e.target.value)}
                disabled={loading}
                className="
                  w-full p-3 rounded-lg
                  bg-gray-50 dark:bg-gray-900
                  border border-gray-300 dark:border-gray-700
                  focus:ring-2 focus:ring-indigo-500 outline-none
                  disabled:opacity-50
                "
              />
            )}

            {/* AMOUNT */}
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={loading}
              className="
                w-full p-3 rounded-lg
                bg-gray-50 dark:bg-gray-900
                border border-gray-300 dark:border-gray-700
                focus:ring-2 focus:ring-indigo-500 outline-none
                disabled:opacity-50
              "
            />

            {/* ACTION BUTTON */}
            <button
              onClick={
                activeTab === "DEPOSIT"
                  ? deposit
                  : activeTab === "WITHDRAW"
                  ? withdraw
                  : transfer
              }
              disabled={loading}
              className={`
                w-full py-3 rounded-lg font-semibold
                text-white flex justify-center items-center gap-2
                transition-all duration-300
                ${
                  activeTab === "DEPOSIT"
                    ? "bg-green-600 hover:bg-green-700 shadow-green-500/30"
                    : activeTab === "WITHDRAW"
                    ? "bg-red-600 hover:bg-red-700 shadow-red-500/30"
                    : "bg-blue-600 hover:bg-blue-700 shadow-blue-500/30"
                }
                shadow-lg
                ${loading && "opacity-60 cursor-not-allowed"}
              `}
            >
              {loading ? (
                <>
                  <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                  Processing...
                </>
              ) : (
                activeTab
              )}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
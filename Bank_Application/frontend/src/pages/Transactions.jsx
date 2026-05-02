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

      await API.post(`/transactions/deposit?accountNumber=${fromAccount}&amount=${amount}`);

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

      await API.post(`/transactions/withdraw?accountNumber=${fromAccount}&amount=${amount}`);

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

      await API.post(`/transactions/transfer?fromAcc=${fromAccount}&toAcc=${toAccount}&amount=${amount}`);

      toast.success("Transfer successful 🚀");
      resetFields();

    } catch (err) {
      toast.error(err.response?.data?.message || "Transfer failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {/* HEADER */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold">Transactions</h1>
        <p className="opacity-80">Manage your money easily</p>
      </div>

      <div className="flex justify-center mt-10 px-4">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg"
        >

          {/* TABS */}
          <div className="flex justify-between mb-6 bg-gray-100 p-1 rounded-xl">
            {["DEPOSIT", "WITHDRAW", "TRANSFER"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                disabled={loading}
                className={`w-full py-2 rounded-lg font-semibold transition ${
                  activeTab === tab
                    ? "bg-indigo-600 text-white shadow"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* FORM */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 40 }}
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
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
            />

            {/* TO ACCOUNT */}
            {activeTab === "TRANSFER" && (
              <input
                type="text"
                placeholder="Target Account"
                value={toAccount}
                onChange={(e) => setToAccount(e.target.value)}
                disabled={loading}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
              />
            )}

            {/* AMOUNT */}
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={loading}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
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
              className={`w-full py-3 rounded-lg text-white font-semibold flex justify-center items-center gap-2 ${
                activeTab === "DEPOSIT"
                  ? "bg-green-500 hover:bg-green-600"
                  : activeTab === "WITHDRAW"
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-blue-500 hover:bg-blue-600"
              } ${loading && "opacity-70 cursor-not-allowed"}`}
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
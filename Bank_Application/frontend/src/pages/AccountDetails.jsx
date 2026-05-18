import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../services/api";
import Navbar from "../components/Navbar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { PieChart, Pie, Cell, Legend } from "recharts";

export default function AccountDetails() {
  const { accountNumber } = useParams();

  const [transactions, setTransactions] = useState([]);
  const [balance, setBalance] = useState(0);
  const [accountType, setAccountType] = useState("");
  const [filter, setFilter] = useState("ALL");

  const getMonthlyData = () => {
    const map = {};

    transactions.forEach((txn) => {
      const date = new Date(txn.timestamp);
      const month = date.toLocaleString("default", { month: "short" });

      if (!map[month]) {
        map[month] = { month, credit: 0, debit: 0 };
      }

      if (txn.type === "CREDIT") {
        map[month].credit += txn.amount;
      } else {
        map[month].debit += txn.amount;
      }
    });

    return Object.values(map).sort(
      (a, b) => new Date(`1 ${a.month}`) - new Date(`1 ${b.month}`)
    );
  };

  const getPieData = () => {
    let credit = 0;
    let debit = 0;

    transactions.forEach((txn) => {
      if (txn.type === "CREDIT") credit += txn.amount;
      else debit += txn.amount;
    });

    return [
      { name: "Credit", value: credit },
      { name: "Debit", value: debit },
    ];
  };

  const getFilteredTransactions = () => {
    const now = new Date();

    return transactions.filter((txn) => {
      const txnDate = new Date(txn.timestamp);

      if (filter === "7D") return now - txnDate <= 7 * 24 * 60 * 60 * 1000;
      if (filter === "30D") return now - txnDate <= 30 * 24 * 60 * 60 * 1000;
      return true;
    });
  };

  const fetchData = useCallback(async () => {
    try {
      const txnRes = await API.get(`/transactions/${accountNumber}`);
      setTransactions(txnRes.data);

      const balRes = await API.get(`/accounts/${accountNumber}/balance`);
      setBalance(balRes.data);

      const accRes = await API.get(`/accounts/${accountNumber}`);
      setAccountType(accRes.data.accountType);
    } catch (err) {
      console.error(err);
      alert("Error loading account details");
    }
  }, [accountNumber]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />

      <div className="p-6">
        {/* ACCOUNT SUMMARY CARD */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6 rounded-2xl shadow-lg mb-6"
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">
                Account: {accountNumber}
              </h2>

              <p className="mt-2 text-sm bg-white/20 inline-block px-3 py-1 rounded">
                {accountType}
              </p>
            </div>
          </div>

          <p className="opacity-80 mt-4">Available Balance</p>
          <p className="text-3xl font-bold mt-1">₹ {balance}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* MONTHLY ANALYTICS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow"
          >
            <h3 className="text-lg font-semibold mb-4">
              Monthly Analytics
            </h3>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={getMonthlyData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="credit"
                  stroke="#16a34a"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="debit"
                  stroke="#dc2626"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* PIE CHART */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow flex flex-col items-center"
          >
            <h3 className="text-lg font-semibold mb-4">
              Spending Breakdown
            </h3>

            <PieChart width={280} height={280}>
              <Pie
                data={getPieData()}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >
                <Cell fill="#16a34a" />
                <Cell fill="#dc2626" />
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </motion.div>
        </div>

        {/* FILTERS */}
        <div className="flex gap-3 mb-4">
          {["ALL", "7D", "30D"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-sm transition ${
                filter === f
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* TRANSACTION TABLE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow"
        >
          <h3 className="text-lg font-semibold mb-4">
            Transaction History
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                  <th className="p-3">Date</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Amount</th>
                </tr>
              </thead>

              <tbody>
                {getFilteredTransactions().map((txn, index) => (
                  <motion.tr
                    key={txn.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="p-3">
                      {new Date(txn.timestamp).toLocaleString()}
                    </td>

                    <td className="p-3 font-medium">{txn.type}</td>

                    <td
                      className={`p-3 font-semibold ${
                        txn.type === "CREDIT"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      ₹ {txn.amount}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
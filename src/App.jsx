import React, { useState, useEffect } from "react";
import { transactionsData } from "./data";

import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import Transactions from "./components/Transactions";
import RoleSwitcher from "./components/RoleSwitcher";
import Insights from "./components/Insights";

function App() {
  const [transactions, setTransactions] = useState(transactionsData);
  const [darkMode, setDarkMode] = useState(false);
  const [role, setRole] = useState("admin");

  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("expense");

  useEffect(() => {
    const saved = localStorage.getItem("transactions");
    if (saved) setTransactions(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleAdd = () => {
    if (!date || !amount || !category) return;

    const newTx = {
      id: Date.now(),
      date,
      amount: Number(amount),
      category,
      type,
    };

    setTransactions((prev) => [...prev, newTx]);

    setDate("");
    setAmount("");
    setCategory("");
    setType("expense");
  };

  return (
    <div
      className={`min-h-screen px-6 py-6 text-base transition-all duration-300 ${
        darkMode ? "bg-[#0f172a] text-white" : "bg-gray-100 text-black"
      }`}
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-wide">Finance Dashboard</h1>

        <div className="flex gap-3 items-center">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 rounded bg-gray-700 text-white"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          <RoleSwitcher role={role} setRole={setRole} />
        </div>
      </div>

      <SummaryCards transactions={transactions} darkMode={darkMode} />

      <Charts transactions={transactions} darkMode={darkMode} />

      <Transactions
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
        darkMode={darkMode}
      />

      <Insights transactions={transactions} darkMode={darkMode} />

      {role === "admin" && (
        <div
          className={`mt-6 p-4 rounded-xl shadow ${
            darkMode
              ? "bg-[#1e293b] text-white border border-gray-700"
              : "bg-white text-black border"
          }`}
        >
          <h2 className="mb-3 font-semibold">Add Transaction</h2>

          <div className="flex gap-3 flex-wrap">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`p-2 rounded ${
                darkMode
                  ? "bg-[#334155] text-white"
                  : "bg-gray-100 border"
              }`}
            />

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`p-2 rounded ${
                darkMode
                  ? "bg-[#334155] text-white"
                  : "bg-gray-100 border"
              }`}
            />

            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`p-2 rounded ${
                darkMode
                  ? "bg-[#334155] text-white"
                  : "bg-gray-100 border"
              }`}
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={`p-2 rounded ${
                darkMode
                  ? "bg-[#334155] text-white"
                  : "bg-gray-100 border"
              }`}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <button
              onClick={handleAdd}
              className="bg-green-500 hover:bg-green-600 text-white px-4 rounded"
            >
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
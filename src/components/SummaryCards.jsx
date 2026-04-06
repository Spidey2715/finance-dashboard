import React from "react";

export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  return (
    <div className="grid grid-cols-3 gap-4 mb-5">
      <div className="p-4 rounded-xl bg-green-500 text-white">
        <h3>Income</h3>
        <p className="text-xl font-bold">₹{income}</p>
      </div>

      <div className="p-4 rounded-xl bg-red-500 text-white">
        <h3>Expenses</h3>
        <p className="text-xl font-bold">₹{expenses}</p>
      </div>

      <div className="p-4 rounded-xl bg-blue-500 text-white">
        <h3>Balance</h3>
        <p className="text-xl font-bold">₹{balance}</p>
      </div>
    </div>
  );
}
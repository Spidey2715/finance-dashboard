import React from "react";

export default function Insights({ transactions, darkMode }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryTotals = {};
  expenses.forEach((t) => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  let topCategory = "";
  let max = 0;

  for (let cat in categoryTotals) {
    if (categoryTotals[cat] > max) {
      max = categoryTotals[cat];
      topCategory = cat;
    }
  }

  return (
    <div
      className={`p-4 rounded-xl shadow-lg ${
        darkMode
          ? "bg-yellow-500 text-black"
          : "bg-yellow-300 text-black"
      }`}
    >
      <h3>Top Spending Category</h3>
      <h2 className="text-xl font-bold">{topCategory}</h2>
      <p>Total Spent: ₹{max}</p>
    </div>
  );
}
import React, { useState } from "react";

export default function Transactions({ transactions, setTransactions, role, darkMode }) {
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div
      className={`p-4 rounded-xl mb-5 shadow-lg ${
        darkMode
          ? "bg-gray-900 border border-gray-700 text-white"
          : "bg-gray-50 border border-gray-300 text-black"
      }`}
    >
      <input
        type="text"
        placeholder="Search category..."
        className={`p-2 w-full mb-3 rounded ${
          darkMode
            ? "bg-gray-800 text-white placeholder-gray-400"
            : "bg-white text-black placeholder-gray-500 border"
        }`}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      <table className="w-full text-left">
        <thead>
          <tr
            className={
              darkMode
                ? "bg-gray-800 text-gray-300"
                : "bg-gray-200 text-black"
            }
          >
            <th className="p-2">Date</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Category</th>
            <th className="p-2">Type</th>
            {role === "admin" && <th className="p-2">Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr
              key={t.id}
              className={`border-b ${
                darkMode ? "border-gray-700" : "border-gray-300"
              }`}
            >
              <td className="p-2">{t.date}</td>
              <td className="p-2">₹{t.amount}</td>
              <td className="p-2">{t.category}</td>

              <td
                className={`p-2 ${
                  t.type === "income"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {t.type}
              </td>

              {role === "admin" && (
                <td className="p-2">
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
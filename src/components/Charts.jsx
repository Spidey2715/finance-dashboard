import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function Charts({ transactions, darkMode }) {
  const data = transactions.reduce((acc, t) => {
    const existing = acc.find((item) => item.name === t.category);
    if (existing) existing.value += t.amount;
    else acc.push({ name: t.category, value: t.amount });
    return acc;
  }, []);

  const COLORS = [
    "#22c55e",
    "#ef4444",
    "#3b82f6",
    "#eab308",
    "#a855f7",
    "#14b8a6",
  ];

  return (
    <div
      className={`p-4 rounded-xl mb-5 shadow-lg ${
        darkMode
          ? "bg-gray-900 border border-gray-700 text-white"
          : "bg-white border border-gray-300 text-black"
      }`}
    >
      <PieChart width={300} height={250}>
        <Pie data={data} cx={150} cy={120} outerRadius={80} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
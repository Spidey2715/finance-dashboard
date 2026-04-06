import React from "react";

export default function RoleSwitcher({ role, setRole }) {
  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
      className="
        px-3 py-1 rounded 
        bg-gray-200 text-black 
        dark:bg-gray-700 dark:text-white
        border border-gray-400 dark:border-gray-600
      "
    >
      <option value="viewer">Viewer</option>
      <option value="admin">Admin</option>
    </select>
  );
}
"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const newTheme = !dark;
    setDark(newTheme);

    document.documentElement.classList.toggle("dark", newTheme);

    localStorage.setItem("theme", newTheme ? "dark" : "light");
  }

  return (
    <button
      onClick={toggleTheme}
       className="
    px-3 py-2
    rounded-md
    border
    border-gray-300
    bg-white
    text-gray-900
    dark:bg-gray-900
    dark:text-white
    dark:border-gray-700
    focus:outline-none
    focus:ring-2
    focus:ring-green-500
    transition
    cursor-pointer
  "
>
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
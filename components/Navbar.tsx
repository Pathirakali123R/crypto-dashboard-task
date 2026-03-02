"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import SearchBar from "./SearchBar";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="
      fixed top-0 left-0 w-full z-50
      border-b
      bg-white dark:bg-black
      dark:border-gray-800
      "
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">

        {/* ✅ Logo */}
        <Link href="/">
          <h1 className="text-xl md:text-2xl font-bold text-green-500">
            coingecko
          </h1>
        </Link>

        {/* ✅ Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm text-gray-600 dark:text-gray-300">
          <span className="hover:text-green-500 cursor-pointer">
            Cryptocurrencies
          </span>
          <span className="hover:text-green-500 cursor-pointer">
            Exchanges
          </span>
          <span className="hover:text-green-500 cursor-pointer">
            NFT
          </span>
          <span className="hover:text-green-500 cursor-pointer">
            API
          </span>
        </div>

        {/* ✅ Right Side */}
        <div className="flex items-center gap-3">

          {/* Hide search on very small screens */}
          <div className="hidden sm:block">
            <SearchBar />
          </div>

          <ThemeToggle />

          {/* ✅ Mobile Menu Button */}
          <button
            className="md:hidden text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ✅ Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          className="
          md:hidden
          border-t
          dark:border-gray-800
          bg-white dark:bg-black
          px-4 pb-4
          space-y-4
          text-gray-700 dark:text-gray-300
          "
        >
          {/* Mobile Search */}
          <SearchBar />

          <p className="hover:text-green-500 cursor-pointer">
            Cryptocurrencies
          </p>
          <p className="hover:text-green-500 cursor-pointer">
            Exchanges
          </p>
          <p className="hover:text-green-500 cursor-pointer">
            NFT
          </p>
          <p className="hover:text-green-500 cursor-pointer">
            API
          </p>
        </div>
      )}
    </nav>
  );
}
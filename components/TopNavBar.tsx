"use client";

import { useState } from "react";

interface TopNavBarProps {
  onToggleSidebar: () => void;
}

const NAV_LINKS = [
  { label: "World", active: true },
  { label: "Politics", active: false },
  { label: "Tech", active: false },
  { label: "Economy", active: false },
  { label: "Culture", active: false },
];

export default function TopNavBar({ onToggleSidebar }: TopNavBarProps) {
  const [searchValue, setSearchValue] = useState("");

  return (
    <header className="bg-white text-black border-b border-stone-200 flex justify-between items-center w-full px-6 h-16 fixed top-0 z-50">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="cursor-pointer hover:bg-stone-100 p-2 transition-colors flex items-center justify-center"
            aria-label="Toggle sidebar"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <span className="text-3xl font-serif font-black tracking-tighter text-black">
            The Archer
          </span>
        </div>

        <nav className="hidden lg:flex gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href="#"
              className={`font-sans uppercase tracking-widest text-xs font-bold transition-colors duration-150 ${
                link.active
                  ? "text-black border-b-2 border-black pb-1"
                  : "text-stone-500 font-medium hover:text-black"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search archives..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="bg-surface-container-low border-none focus:ring-1 focus:ring-primary text-xs w-64 py-2 px-4 font-body outline-none"
          />
          <span className="material-symbols-outlined absolute right-3 top-1.5 text-stone-400">
            search
          </span>
        </div>
        <button
          className="material-symbols-outlined text-black"
          aria-label="Account"
        >
          account_circle
        </button>
      </div>
    </header>
  );
}

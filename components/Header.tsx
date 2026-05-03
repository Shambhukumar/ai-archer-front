"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", key: "general" },
  { label: "Middle East", key: "middleEast" },
  { label: "Business", key: "business" },
  // { label: "Technology", key: "technology" },
  // { label: "Finance", key: "finance" },
];

export default function Header() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true); // Default to dark

  const activeKey = searchParams.get("category") || "general";

  // --- Read from Local Storage on Mount ---
  useEffect(() => {
    // 1. Get the saved theme from local storage
    const savedTheme = localStorage.getItem("archer-theme");

    // 2. If the user previously chose light mode, apply it
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      // 3. Otherwise, default to dark mode
      document.documentElement.classList.add("dark");
      setIsDark(true);
      // Optional: Save the default state so it exists in storage
      if (!savedTheme) localStorage.setItem("archer-theme", "dark");
    }
  }, []);

  // --- Save to Local Storage on Toggle ---
  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("archer-theme", "light"); // Save choice
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("archer-theme", "dark"); // Save choice
      setIsDark(true);
    }
  };

  const handleNavigation = (key: string) => {
    router.push(`?category=${key}`, { scroll: false });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant shadow-lg transition-colors duration-300">
      <div className="flex justify-between items-center px-6 md:px-12 h-20 max-w-8xl mx-auto">
        
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center">
            <span className="text-4xl text-on-surface tracking-wider font-[family-name:var(--font-nyt)] transition-colors duration-300">
              The Archers
            </span>
          </Link>

          <nav className="hidden lg:flex gap-8 items-center pt-2">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => handleNavigation(link.key)}
                className={`text-xs uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeKey === link.key
                    ? "text-primary font-bold border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme}
            className="p-2 text-on-surface-variant hover:text-primary transition-colors duration-300 flex items-center justify-center"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <span className="material-symbols-outlined text-[28px] font-light">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 bg-surface-container rounded-md border border-outline-variant text-on-surface transition-colors duration-300"
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
        isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
      } bg-surface-container/95 border-b border-outline-variant`}>
        <nav className="flex flex-col p-8 gap-6">
          {navLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => handleNavigation(link.key)}
              className={`text-left text-2xl font-serif transition-colors duration-300 ${
                activeKey === link.key ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
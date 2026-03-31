"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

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

  const activeKey = searchParams.get("category") || "general";

  const handleNavigation = (key: string) => {
    router.push(`?category=${key}`, { scroll: false });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-2xl">
      <div className="flex justify-between items-center px-6 md:px-12 h-20 max-w-8xl mx-auto">
        
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center">
            {/* We use 'font-[family-name]' to call the variable 
               defined in layout.tsx 
            */}
            <span className="text-4xl text-slate-50 tracking-wider font-[family-name:var(--font-nyt)]">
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
                    ? "text-blue-400 font-bold border-b-2 border-blue-400 pb-1"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {/* <button className="p-2 text-slate-400 hover:text-blue-400 transition-colors">
            <span className="material-symbols-outlined text-2xl font-light">search</span>
          </button> */}
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 bg-slate-900 rounded-md border border-slate-800 text-slate-100"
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
      } bg-slate-950/95 border-b border-slate-800`}>
        <nav className="flex flex-col p-8 gap-6">
          {navLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => handleNavigation(link.key)}
              className={`text-left text-2xl font-serif ${
                activeKey === link.key ? "text-blue-400" : "text-slate-400"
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
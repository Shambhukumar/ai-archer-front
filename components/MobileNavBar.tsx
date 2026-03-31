"use client";

const MOBILE_NAV = [
  { icon: "newspaper", label: "News", active: true, filled: true },
  { icon: "explore", label: "Explore", active: false, filled: false },
  { icon: "bookmark", label: "Library", active: false, filled: false },
  { icon: "auto_awesome", label: "AI", active: false, filled: false },
];

export default function MobileNavBar() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 flex justify-around py-3 z-50">
      {MOBILE_NAV.map((item) => (
        <button
          key={item.label}
          className={`flex flex-col items-center gap-1 ${
            item.active ? "text-black" : "text-stone-400"
          }`}
          aria-label={item.label}
        >
          <span
            className={item.filled ? "material-symbols-filled" : "material-symbols-outlined"}
            style={
              item.filled
                ? { fontVariationSettings: "'FILL' 1" }
                : undefined
            }
          >
            {item.icon}
          </span>
          <span className="text-[10px] font-label uppercase">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

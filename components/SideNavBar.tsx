"use client";

interface SideNavBarProps {
  collapsed: boolean;
}

const NAV_ITEMS = [
  { icon: "dashboard", label: "Dashboard", active: false, href: "#" },
  { icon: "newspaper", label: "Latest News", active: true, href: "#" },
  { icon: "library_books", label: "My Library", active: false, href: "#" },
  { icon: "bookmark", label: "Saved Reports", active: false, href: "#" },
  { icon: "edit_note", label: "Editorial Desk", active: false, href: "#" },
];

export default function SideNavBar({ collapsed }: SideNavBarProps) {
  return (
    <aside
      className={`hidden md:flex flex-col fixed left-0 top-0 pt-20 z-40 bg-stone-50 border-r border-stone-200 transition-all duration-300 h-full ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {!collapsed && (
        <div className="px-6 mb-8">
          <h2 className="text-lg font-serif font-bold text-black">
            Editorial Feed
          </h2>
          <p className="text-xs text-stone-500 font-body">Vol. 42, No. 8</p>
        </div>
      )}

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`flex items-center gap-3 px-6 py-2 transition-all ${
              item.active
                ? "bg-stone-200 text-black font-bold"
                : "text-stone-600 hover:bg-stone-100"
            }`}
          >
            <span
              className={`material-symbols-outlined shrink-0 ${
                item.active ? "material-symbols-filled" : ""
              }`}
            >
              {item.icon}
            </span>
            {!collapsed && (
              <span className="font-body text-sm whitespace-nowrap">
                {item.label}
              </span>
            )}
          </a>
        ))}
      </nav>

      <div className="p-6 border-t border-stone-200">
        <a
          href="#"
          className="flex items-center gap-3 py-2 text-stone-500 hover:text-black transition-colors"
        >
          <span className="material-symbols-outlined shrink-0">settings</span>
          {!collapsed && (
            <span className="text-xs font-label uppercase tracking-widest whitespace-nowrap">
              Settings
            </span>
          )}
        </a>
        <a
          href="#"
          className="flex items-center gap-3 py-2 text-stone-500 hover:text-black transition-colors"
        >
          <span className="material-symbols-outlined shrink-0">
            help_outline
          </span>
          {!collapsed && (
            <span className="text-xs font-label uppercase tracking-widest whitespace-nowrap">
              Support
            </span>
          )}
        </a>
      </div>
    </aside>
  );
}

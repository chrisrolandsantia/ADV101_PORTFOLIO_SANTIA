"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar({ brand = "My Portfolio" }) {
  const pathname = usePathname();
  const { dark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-1/2 top-4 z-20 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2">
      <nav
        aria-label="Pages"
        className="rounded-2xl border border-slate-200/70 bg-white/80 px-5 py-3 shadow-sm backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-slate-900/75"
      >
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="shrink-0 text-lg font-semibold">
            {brand}
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 text-base sm:flex">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      "whitespace-nowrap rounded-lg px-4 py-2 transition " +
                      (isActive
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                        : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white")
                    }
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleTheme}
              aria-label="Toggle light and dark mode"
              className="h-10 w-10 shrink-0 rounded-lg hover:bg-slate-900/5 dark:hover:bg-white/10"
            >
              {dark ? "☀" : "☾"}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              className="h-10 w-10 shrink-0 rounded-lg hover:bg-slate-900/5 dark:hover:bg-white/10 sm:hidden"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <ul className="mt-3 flex flex-col gap-1 border-t border-slate-200 pt-3 dark:border-slate-800 sm:hidden">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={
                      "block rounded-lg px-4 py-2 " +
                      (isActive
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                        : "text-slate-600 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10")
                    }
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </header>
  );
}
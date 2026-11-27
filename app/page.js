"use client";

import { useState, useEffect } from "react";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const PAGES = ["Home", "About", "Skills", "Projects", "Contact"];

export default function App() {
  const [page, setPage] = useState("Home");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const views = {
    Home: <Home go={setPage} />,
    About: <About />,
    Skills: <Skills />,
    Projects: <Projects />,
    Contact: <Contact />,
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <nav className="fixed z-10 top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl flex items-center gap-3 rounded-full bg-stone-900 px-5 py-3 shadow-lg">
        <button
          onClick={() => setPage("Home")}
          className="font-[family-name:var(--font-pixel)] text-xs text-white shrink-0"
        >
          Portfolio
        </button>

        <ul className="flex flex-1 justify-end gap-2 overflow-x-auto">
          {PAGES.map((p) => (
            <li key={p}>
              <button
                onClick={() => setPage(p)}
                className={
                  "px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap " +
                  (page === p
                    ? "bg-red-500 text-white"
                    : "bg-white text-stone-900 hover:bg-red-100")
                }
              >
                {p}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setDark(!dark)}
          aria-label="Toggle light and dark mode"
          className="shrink-0 w-10 h-10 rounded-full border-2 border-red-400 text-white hover:bg-stone-700"
        >
          {dark ? "☀" : "☾"}
        </button>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-12">{views[page]}</main>
    </div>
  );
}
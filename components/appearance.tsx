"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const mode = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = mode;
    try {
      localStorage.setItem("qb-theme", mode);
    } catch {
      // The current document still reflects the choice when storage is blocked.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle}>
      <span className="to-dark" title="Switch to dark mode">
        <Moon aria-hidden="true" /><span className="visually-hidden">Switch to dark mode</span>
      </span>
      <span className="to-light" title="Switch to light mode">
        <Sun aria-hidden="true" /><span className="visually-hidden">Switch to light mode</span>
      </span>
    </button>
  );
}

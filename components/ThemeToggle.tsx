"use client";

import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const toggle = () => {
    // Suspend all transitions so every element swaps colors in the same frame.
    const style = document.createElement("style");
    style.textContent = "*,*::before,*::after{transition:none!important}";
    document.head.appendChild(style);

    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {}

    // Force a reflow so the new colors apply before transitions come back.
    void document.body.offsetHeight;
    requestAnimationFrame(() => style.remove());
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
    >
      <Sun className="size-4 hidden dark:block" />
      <Moon className="size-4 dark:hidden" />
    </button>
  );
};

export default ThemeToggle;

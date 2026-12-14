"use client";
import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:border-[var(--accent-primary)]/40 hover:shadow-xl"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 text-[var(--accent-primary)] transition-transform duration-200" />
      ) : (
        <Moon className="h-5 w-5 text-[var(--accent-primary)] transition-transform duration-200" />
      )}
    </button>
  );
}

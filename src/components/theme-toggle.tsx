"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggle = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle theme"
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
    >
      {/* Both icons are always rendered; visibility is controlled purely by
          CSS so there is no client/server hydration mismatch. */}
      <Sun className="w-5 h-5 hidden dark:block text-yellow-400" />
      <Moon className="w-5 h-5 block dark:hidden text-gray-600" />
    </button>
  );
}

"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const handleThemeChange = () => setTheme(isDark ? "light" : "dark");

  return (
    <button
      onClick={handleThemeChange}
      className="w-8.5 h-8.5 flex justify-center items-center rounded-lg border p-2 transition-colors hover:bg-gray-500 dark:hover:bg-gray-800"
    >
      <Moon className="hidden dark:block" />
      <Sun className="dark:hidden" />
    </button>
  );
}

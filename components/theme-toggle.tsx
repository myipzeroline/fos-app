"use client";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { readTheme, setTheme, subscribeTheme } from "@/lib/theme";
export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readTheme,
    () => "light" as const,
  );
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark mode"
      aria-pressed={theme === "dark"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(readTheme() === "dark" ? "light" : "dark")}
    >
      <Moon className="theme-moon" size={17} aria-hidden="true" />
      <Sun className="theme-sun" size={17} aria-hidden="true" />
    </button>
  );
}

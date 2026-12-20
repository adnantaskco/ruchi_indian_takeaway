"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeContext";

interface ThemeToggleProps {
  compact?: boolean;
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
      title={isDark ? "Day Mode" : "Night Mode"}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 text-cream hover:border-saffron/60 hover:text-saffron-light transition-all cursor-pointer ${
        compact ? "h-9 w-9" : "h-9 px-3 text-xs font-medium"
      }`}
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-saffron-light" />
          {!compact && <span className="hidden xl:inline">Day</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-saffron-light" />
          {!compact && <span className="hidden xl:inline">Night</span>}
        </>
      )}
    </button>
  );
}

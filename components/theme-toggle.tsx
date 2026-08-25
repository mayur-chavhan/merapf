"use client";

import { useTheme } from "@/app/providers";
import { cn } from "@/lib/utils";

/**
 * Dark/light toggle, UX4G icon-button styling — placed next to the user
 * profile in the header (components/app-shell.tsx). Flips both Tailwind's
 * `.dark` class and UX4G's `data-theme` attribute in one click; see
 * app/providers.tsx's ThemeProvider for why both are needed.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className={cn("ux4g-icon-btn ux4g-icon-btn-text-primary ux4g-icon-btn-md")}
    >
      <i className="ux4g-icon-outlined" aria-hidden="true">
        {isDark ? "light_mode" : "dark_mode"}
      </i>
    </button>
  );
}

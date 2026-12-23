// components/theme/ThemeProvider.tsx

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_THEME_MODE,
  SYSTEM_DARK_THEME_QUERY,
  THEME_CHANGE_EVENT,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from "@/lib/config/theme";

type ThemeContextValue = {
  isDark: boolean;
  setThemeMode: (mode: "light" | "dark") => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

let volatileThemeMode: ThemeMode | null = null;

function readThemeMode(): ThemeMode {
  if (volatileThemeMode !== null) {
    return volatileThemeMode;
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    // Storage may be unavailable; the system preference remains the default.
  }
  return DEFAULT_THEME_MODE;
}

function subscribeToTheme(onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === null) {
      volatileThemeMode = null;
      onChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

function subscribeToSystemTheme(onChange: () => void) {
  const query = window.matchMedia(SYSTEM_DARK_THEME_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSystemDarkSnapshot() {
  return window.matchMedia(SYSTEM_DARK_THEME_QUERY).matches;
}

function getServerSystemDarkSnapshot() {
  return false;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const themeMode = useSyncExternalStore(
    subscribeToTheme,
    readThemeMode,
    () => DEFAULT_THEME_MODE,
  );
  const systemDark = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemDarkSnapshot,
    getServerSystemDarkSnapshot,
  );
  const isDark = themeMode === "dark" || (themeMode === "system" && systemDark);

  useEffect(() => {
    // Read the current browser preference, not the hydration snapshot. The
    // inline layout script has already applied the correct theme at first paint.
    const currentMode = readThemeMode();
    const resolvedDark =
      currentMode === "dark" ||
      (currentMode === "system" && window.matchMedia(SYSTEM_DARK_THEME_QUERY).matches);
    document.documentElement.setAttribute("data-theme", resolvedDark ? "dark" : "light");
  }, [themeMode, systemDark]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      isDark,
      setThemeMode: (mode) => {
        // Apply immediately, then notify both switches in this tab.
        document.documentElement.setAttribute("data-theme", mode);
        volatileThemeMode = mode;
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, mode);
        } catch {
          // Theme remains active for the current page if storage is blocked.
        }
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
      },
    }),
    [isDark],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

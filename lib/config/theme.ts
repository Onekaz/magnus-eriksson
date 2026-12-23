// lib/config/theme.ts

export const THEME_STORAGE_KEY = "magnus-eriksson-theme-mode";
export const THEME_CHANGE_EVENT = "magnus-eriksson:theme-change";
export const SYSTEM_DARK_THEME_QUERY = "(prefers-color-scheme: dark)";

export type ThemeMode = "system" | "light" | "dark";
export const DEFAULT_THEME_MODE: ThemeMode = "system";

// components/theme/ThemeSwitch.tsx

"use client";

import Sun from "@/components/icons/Sun";
import { useTheme } from "@/components/theme/ThemeProvider";
import {
  DESKTOP_THEME_SWITCH_HEIGHT_PX,
  DESKTOP_THEME_SWITCH_KNOB_SIZE_PX,
  DESKTOP_THEME_SWITCH_PADDING_PX,
  DESKTOP_THEME_SWITCH_RADIUS_PX,
  DESKTOP_THEME_SWITCH_SUN_SIZE_PX,
  DESKTOP_THEME_SWITCH_TRANSITION_MS,
  DESKTOP_THEME_SWITCH_WIDTH_PX,
} from "@/lib/config/desktop";
import {
  MOBILE_THEME_SWITCH_HEIGHT_PX,
  MOBILE_THEME_SWITCH_KNOB_SIZE_PX,
  MOBILE_THEME_SWITCH_PADDING_PX,
  MOBILE_THEME_SWITCH_RADIUS_PX,
  MOBILE_THEME_SWITCH_SUN_SIZE_PX,
  MOBILE_THEME_SWITCH_TRANSITION_MS,
  MOBILE_THEME_SWITCH_WIDTH_PX,
} from "@/lib/config/mobile";
import type { SiteLanguage } from "@/lib/content/profile";

type ThemeSwitchProps = {
  variant: "desktop" | "mobile";
  language: SiteLanguage;
};

export default function ThemeSwitch({ variant, language }: ThemeSwitchProps) {
  const { isDark, setThemeMode } = useTheme();
  const desktop = variant === "desktop";
  const width = desktop ? DESKTOP_THEME_SWITCH_WIDTH_PX : MOBILE_THEME_SWITCH_WIDTH_PX;
  const height = desktop ? DESKTOP_THEME_SWITCH_HEIGHT_PX : MOBILE_THEME_SWITCH_HEIGHT_PX;
  const knobSize = desktop ? DESKTOP_THEME_SWITCH_KNOB_SIZE_PX : MOBILE_THEME_SWITCH_KNOB_SIZE_PX;
  const padding = desktop ? DESKTOP_THEME_SWITCH_PADDING_PX : MOBILE_THEME_SWITCH_PADDING_PX;
  const radius = desktop ? DESKTOP_THEME_SWITCH_RADIUS_PX : MOBILE_THEME_SWITCH_RADIUS_PX;
  const sunSize = desktop ? DESKTOP_THEME_SWITCH_SUN_SIZE_PX : MOBILE_THEME_SWITCH_SUN_SIZE_PX;
  const transitionMs = desktop ? DESKTOP_THEME_SWITCH_TRANSITION_MS : MOBILE_THEME_SWITCH_TRANSITION_MS;

  return (
    <button
      type="button"
      role="switch"
      aria-label={language === "sv" ? "Mörkt läge" : "Dark mode"}
      aria-checked={isDark}
      onClick={() => setThemeMode(isDark ? "light" : "dark")}
      style={{
        position: "relative",
        display: "block",
        flexShrink: 0,
        width,
        height,
        padding: 0,
        border: "none",
        borderRadius: radius,
        backgroundColor: isDark ? "var(--color-primary)" : "var(--color-border)",
        transition: `background-color ${transitionMs}ms ease`,
        cursor: "pointer",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: padding,
          left: isDark ? width - padding - knobSize : padding,
          width: knobSize,
          height: knobSize,
          borderRadius: "50%",
          backgroundColor: "var(--color-surface)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-primary)",
          transition: `left ${transitionMs}ms ease`,
        }}
      >
        {isDark ? null : <Sun size={sunSize} />}
      </span>
    </button>
  );
}

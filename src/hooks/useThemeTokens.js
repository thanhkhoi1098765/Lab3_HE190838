import { useTheme } from "./useTheme";

export function useThemeTokens() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return {
    isDark,
    bg:      isDark ? "#1a1a2e" : "#f0f2f5",
    cardBg:  isDark ? "#16213e" : "#ffffff",
    border:  isDark ? "#2a2a4a" : "#d1d5db",
    text:    isDark ? "#e8e8f0" : "#111827",
    muted:   isDark ? "#6b7280" : "#9ca3af",
    inputBg: isDark ? "#0f172a" : "#f9fafb",
  };
}

import { useTheme } from "../hooks/useTheme";
import { useThemeTokens } from "../hooks/useThemeTokens";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { border, cardBg, text } = useThemeTokens();
  const isDark = theme === "dark";

  return (
    <div style={{ marginBottom: "24px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: 700, margin: "0 0 10px", color: text }}>
        Student Management
      </h1>
      <button
        onClick={toggleTheme}
        style={{
          padding: "6px 16px",
          borderRadius: "6px",
          border: `1px solid ${border}`,
          background: cardBg,
          color: text,
          cursor: "pointer",
          fontSize: "13px",
          fontWeight: 600,
        }}
      >
        {isDark ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

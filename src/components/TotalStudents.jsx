import { useThemeTokens } from "../hooks/useThemeTokens";

export function TotalStudents({ filteredCount, totalCount }) {
  const { text, muted } = useThemeTokens();

  return (
    <div style={{ fontSize: "14px", color: muted, fontWeight: 500 }}>
      Total Students:{" "}
      <strong style={{ color: text }}>{filteredCount}</strong>
      {filteredCount !== totalCount && (
        <span> (filtered from {totalCount})</span>
      )}
    </div>
  );
}

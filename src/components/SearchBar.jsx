import { useThemeTokens } from "../hooks/useThemeTokens";
import { MAJORS } from "../constants";

export function SearchBar({ search, filterMajor, onSearchChange, onFilterChange }) {
  const { border, text, inputBg } = useThemeTokens();

  const inputStyle = {
    padding: "8px 12px",
    borderRadius: "6px",
    border: `1px solid ${border}`,
    background: inputBg,
    color: text,
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
      <input
        style={{ ...inputStyle, flex: 1 }}
        placeholder="Search student..."
        value={search}
        onChange={onSearchChange}
      />
      <select
        style={{ ...inputStyle, minWidth: "180px", cursor: "pointer" }}
        value={filterMajor}
        onChange={onFilterChange}
      >
        <option value="All Majors">All Majors</option>
        {MAJORS.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
    </div>
  );
}

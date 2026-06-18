import { useThemeTokens } from "../hooks/useThemeTokens";

export function StudentRow({ student, isEditing, onEdit, onDelete, tdStyle }) {
  const { isDark, border, muted } = useThemeTokens();

  return (
    <tr style={{ background: isEditing ? (isDark ? "#1e2a4a" : "#ede9fe") : "transparent" }}>

      <td style={{ ...tdStyle, color: muted, fontSize: "12px" }}>
        #{String(student.id).slice(-5)}
      </td>

      <td style={{ ...tdStyle, fontWeight: 600 }}>
        {student.name}
      </td>

      <td style={tdStyle}>
        {student.age}
      </td>

      <td style={tdStyle}>
        <span
          style={{
            fontSize: "12px",
            fontWeight: 600,
            padding: "3px 10px",
            borderRadius: "20px",
            background: isDark ? "#1e2a4a" : "#ede9fe",
            color: isDark ? "#a5b4fc" : "#4f46e5",
          }}
        >
          {student.major}
        </span>
      </td>

      <td style={{ ...tdStyle, textAlign: "center" }}>
        <button
          onClick={() => onEdit(student)}
          style={{
            padding: "4px 12px",
            marginRight: "6px",
            borderRadius: "5px",
            border: `1px solid ${isDark ? "#2a4a7f" : "#bfdbfe"}`,
            background: isDark ? "#1e3a5f" : "#eff6ff",
            color: isDark ? "#60a5fa" : "#2563eb",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(student.id)}
          style={{
            padding: "4px 12px",
            borderRadius: "5px",
            border: `1px solid ${isDark ? "#6b2f2f" : "#fecaca"}`,
            background: isDark ? "#3b1f1f" : "#fef2f2",
            color: isDark ? "#f87171" : "#dc2626",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </td>

    </tr>
  );
}

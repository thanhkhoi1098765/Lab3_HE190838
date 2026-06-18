import { useThemeTokens } from "../hooks/useThemeTokens";
import { MAJORS } from "../constants";

export function StudentForm({
  name, age, major, editingId, errors,
  onNameChange, onAgeChange, onMajorChange,
  onSubmit, onCancel,
}) {
  const { border, cardBg, text, muted, inputBg } = useThemeTokens();

  const inputStyle = {
    padding: "8px 12px",
    borderRadius: "6px",
    border: `1px solid ${border}`,
    background: inputBg,
    color: text,
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    width: "100%",
  };

  return (
    <div
      style={{
        background: cardBg,
        border: `1px solid ${border}`,
        borderRadius: "10px",
        padding: "16px",
        marginBottom: "16px",
      }}
    >
      <div style={{ display: "flex", gap: "10px", alignItems: "flex-end", flexWrap: "wrap" }}>

        {/* Name */}
        <div style={{ flex: 2, minWidth: "140px" }}>
          <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px", color: muted }}>
            Name
          </label>
          <input
            style={{ ...inputStyle, borderColor: errors.name ? "#ef4444" : border }}
            placeholder="Student name"
            value={name}
            onChange={onNameChange}
          />
          {errors.name && (
            <span style={{ color: "#ef4444", fontSize: "11px" }}>{errors.name}</span>
          )}
        </div>

        {/* Age */}
        <div style={{ flex: 1, minWidth: "90px" }}>
          <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px", color: muted }}>
            Age
          </label>
          <input
            style={{ ...inputStyle, borderColor: errors.age ? "#ef4444" : border }}
            placeholder="Age"
            type="number"
            min="1"
            max="120"
            value={age}
            onChange={onAgeChange}
          />
          {errors.age && (
            <span style={{ color: "#ef4444", fontSize: "11px" }}>{errors.age}</span>
          )}
        </div>

        {/* Major */}
        <div style={{ flex: 2, minWidth: "160px" }}>
          <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px", color: muted }}>
            Major
          </label>
          <select
            style={{ ...inputStyle, cursor: "pointer" }}
            value={major}
            onChange={onMajorChange}
          >
            {MAJORS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}>
          <button
            onClick={onSubmit}
            style={{
              padding: "8px 18px",
              borderRadius: "6px",
              border: "none",
              background: editingId !== null ? "#0891b2" : "#4f46e5",
              color: "#fff",
              fontWeight: 700,
              fontSize: "14px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {editingId !== null ? "Save Changes" : "Add Student"}
          </button>

          {editingId !== null && (
            <button
              onClick={onCancel}
              style={{
                padding: "8px 14px",
                borderRadius: "6px",
                border: `1px solid ${border}`,
                background: "transparent",
                color: text,
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Cancel
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

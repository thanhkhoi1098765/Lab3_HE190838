import { useThemeTokens } from "../hooks/useThemeTokens";
import { StudentRow } from "./StudentRow";
import { TotalStudents } from "./TotalStudents";

export function StudentTable({
  filtered, students, search, filterMajor,
  editingId, onEdit, onDelete,
}) {
  const { cardBg, border, text, muted, inputBg } = useThemeTokens();

  const thStyle = {
    padding: "10px 14px",
    textAlign: "left",
    fontSize: "13px",
    fontWeight: 600,
    color: muted,
    borderBottom: `1px solid ${border}`,
    background: inputBg,
  };

  const tdStyle = {
    padding: "10px 14px",
    fontSize: "14px",
    borderBottom: `1px solid ${border}`,
    color: text,
  };

  return (
    <>
      <div
        style={{
          background: cardBg,
          border: `1px solid ${border}`,
          borderRadius: "10px",
          overflow: "hidden",
          marginBottom: "16px",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
          <colgroup>
            <col style={{ width: "80px" }} />
            <col />
            <col style={{ width: "70px" }} />
            <col style={{ width: "220px" }} />
            <col style={{ width: "160px" }} />
          </colgroup>
          <thead>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Age</th>
              <th style={thStyle}>Major</th>
              <th style={{ ...thStyle, textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  style={{ ...tdStyle, textAlign: "center", padding: "32px", color: muted }}
                >
                  {search || filterMajor !== "All Majors"
                    ? "No students match."
                    : "No students yet. Add one above."}
                </td>
              </tr>
            ) : (
              filtered.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  isEditing={editingId === student.id}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  tdStyle={tdStyle}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <TotalStudents filteredCount={filtered.length} totalCount={students.length} />
    </>
  );
}

import { useState, useEffect, useReducer, useMemo, useCallback } from "react";
import { useThemeTokens } from "../hooks/useThemeTokens";
import { studentReducer } from "../reducers/studentReducer";
import { MAJORS, initialStudents } from "../constants";
import { Header } from "../components/Header";
import { StudentForm } from "../components/StudentForm";
import { SearchBar } from "../components/SearchBar";
import { StudentTable } from "../components/StudentTable";

export function StudentManagement() {
  const { bg, text } = useThemeTokens();

  const [students, dispatch] = useReducer(studentReducer, []);
  const [name,        setName]        = useState("");
  const [age,         setAge]         = useState("");
  const [major,       setMajor]       = useState(MAJORS[0]);
  const [editingId,   setEditingId]   = useState(null);
  const [search,      setSearch]      = useState("");
  const [filterMajor, setFilterMajor] = useState("All Majors");
  const [errors,      setErrors]      = useState({});

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("students");
    dispatch({
      type: "LOAD_STUDENTS",
      payload: saved ? JSON.parse(saved) : initialStudents,
    });
  }, []);

  // Save to localStorage whenever students change
  useEffect(() => {
    if (students.length > 0 || localStorage.getItem("students")) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students]);

  // useMemo: filter + search
  const filtered = useMemo(
    () =>
      students.filter((s) => {
        const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
        const matchMajor = filterMajor === "All Majors" || s.major === filterMajor;
        return matchSearch && matchMajor;
      }),
    [students, search, filterMajor]
  );

  // Validation
  const validate = useCallback(() => {
    const e = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!age || isNaN(age) || Number(age) < 1 || Number(age) > 120)
      e.age = "Enter a valid age (1–120).";
    return e;
  }, [name, age]);

  // Clear form
  const clearForm = useCallback(() => {
    setName("");
    setAge("");
    setMajor(MAJORS[0]);
    setEditingId(null);
    setErrors({});
  }, []);

  // Add or update student
  const handleSubmit = useCallback(() => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    if (editingId !== null) {
      dispatch({ type: "UPDATE_STUDENT", payload: { id: editingId, name: name.trim(), age: Number(age), major } });
    } else {
      dispatch({ type: "ADD_STUDENT", payload: { id: Date.now(), name: name.trim(), age: Number(age), major } });
    }
    clearForm();
  }, [editingId, name, age, major, validate, clearForm]);

  // Load student into form for editing
  const handleEdit = useCallback((student) => {
    setEditingId(student.id);
    setName(student.name);
    setAge(String(student.age));
    setMajor(student.major);
    setErrors({});
  }, []);

  // Delete student
  const handleDelete = useCallback((id) => {
    dispatch({ type: "DELETE_STUDENT", payload: id });
    if (editingId === id) clearForm();
  }, [editingId, clearForm]);

  // useCallback: form field handlers
  const handleNameChange   = useCallback((e) => { setName(e.target.value);  setErrors((p) => ({ ...p, name: undefined })); }, []);
  const handleAgeChange    = useCallback((e) => { setAge(e.target.value);   setErrors((p) => ({ ...p, age:  undefined })); }, []);
  const handleMajorChange  = useCallback((e) => setMajor(e.target.value), []);
  const handleSearchChange = useCallback((e) => setSearch(e.target.value), []);
  const handleFilterChange = useCallback((e) => setFilterMajor(e.target.value), []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: bg,
        color: text,
        fontFamily: "sans-serif",
        padding: "32px 24px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>

        <Header />

        <StudentForm
          name={name}
          age={age}
          major={major}
          editingId={editingId}
          errors={errors}
          onNameChange={handleNameChange}
          onAgeChange={handleAgeChange}
          onMajorChange={handleMajorChange}
          onSubmit={handleSubmit}
          onCancel={clearForm}
        />

        <SearchBar
          search={search}
          filterMajor={filterMajor}
          onSearchChange={handleSearchChange}
          onFilterChange={handleFilterChange}
        />

        <StudentTable
          filtered={filtered}
          students={students}
          search={search}
          filterMajor={filterMajor}
          editingId={editingId}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

      </div>
    </div>
  );
}

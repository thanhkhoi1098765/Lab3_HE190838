import { ThemeProvider } from "./contexts/ThemeProvider";
import { StudentManagement } from "./pages/StudentManagement";

export default function App() {
  return (
    <ThemeProvider>
      <StudentManagement />
    </ThemeProvider>
  );
}
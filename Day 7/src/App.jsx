
import { useEffect, useState } from "react";
import API from "./api";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const response = await API.get("/");
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Could not load students. Check whether the backend is running.");
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadStudents = async () => {
      try {
        const response = await API.get("/");
        if (!ignore) setStudents(response.data);
      } catch (error) {
        if (!ignore) {
          console.error("Error fetching students:", error);
          alert("Could not load students. Check whether the backend is running.");
        }
      }
    };

    loadStudents();

    return () => {
      ignore = true;
    };
  }, []);

  const addStudent = async (formData) => {
    try {
      await API.post("/", formData);
      alert("Student added successfully!");
      fetchStudents();
    } catch (error) {
      alert(error.response?.data?.message || "Error adding student");
    }
  };

  const updateStudent = async (formData) => {
    try {
      await API.put(`/${editingStudent._id}`, formData);
      alert("Student updated successfully!");
      setEditingStudent(null);
      fetchStudents();
    } catch (error) {
      alert(error.response?.data?.message || "Error updating student");
    }
  };

  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/${id}`, {
        data: { role: "admin" },
      });

      alert("Student deleted successfully!");
      fetchStudents();
    } catch (error) {
      alert(error.response?.data?.message || "Error deleting student");
    }
  };

  return (
    <div className="app">
      <h1>Student Management System</h1>

      <StudentForm
        key={editingStudent?._id || "new"}
        editingStudent={editingStudent}
        onAddStudent={addStudent}
        onUpdateStudent={updateStudent}
        onCancel={() => setEditingStudent(null)}
      />

      <StudentList
        students={students}
        onEdit={setEditingStudent}
        onDelete={deleteStudent}
      />
    </div>
  );
}

export default App;


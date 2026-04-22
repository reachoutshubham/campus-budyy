import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";
import "./styles/App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editStudent, setEditStudent] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);  

 
  useEffect(() => {
    try {
      const savedStudents = localStorage.getItem("students");
      if (savedStudents) {
        setStudents(JSON.parse(savedStudents));
      }
    } catch (error) {
      console.error("Error loading from localStorage", error);
    }
    setIsLoaded(true);  
  }, []);
 
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("students", JSON.stringify(students));
      } catch (error) {
        console.error("Error saving to localStorage", error);
      }
    }
  }, [students, isLoaded]);

  const addStudent = (student) => {
    if (editStudent) {
      setStudents(
        students.map((s) => (s.id === student.id ? student : s))
      );
      setEditStudent(null);
    } else {
      setStudents([...students, { ...student, id: Date.now() }]);
    }
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const overallCGPA =
    students.length > 0
      ? (
          students.reduce((acc, s) => acc + Number(s.cgpa || 0), 0) /
          students.length
        ).toFixed(2)
      : 0;

  return (
    <div className="container">
      <h1 className="title">CampusBuddy</h1>

      <div className="cgpa-box">
        Overall CGPA: <span>{overallCGPA}</span>
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <StudentForm addStudent={addStudent} editStudent={editStudent} />

      <StudentList
        students={filteredStudents}
        deleteStudent={deleteStudent}
        setEditStudent={setEditStudent}
      />
    </div>
  );
}

export default App;
import { useState, useEffect } from "react";
import "../styles/Form.css";

function StudentForm({ addStudent, editStudent }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    semester: "",
    cgpa: ""
  });

  useEffect(() => {
    if (editStudent) setForm(editStudent);
  }, [editStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(form);
    setForm({ name: "", email: "", course: "", semester: "", cgpa: "" });
  };

  return (
    <form className="form-wide" onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
      <input name="course" value={form.course} onChange={handleChange} placeholder="Course" required />
      <input name="semester" value={form.semester} onChange={handleChange} placeholder="Semester" required />
      <input name="cgpa" value={form.cgpa} onChange={handleChange} placeholder="CGPA" required />
      <button type="submit">{editStudent ? "Update" : "Add"}</button>
    </form>
  );
}

export default StudentForm;
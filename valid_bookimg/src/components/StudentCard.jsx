import "../styles/Card.css";

function StudentCard({ student, deleteStudent, setEditStudent }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>{student.email}</p>
      <p>Course: {student.course}</p>
      <p>Semester: {student.semester}</p>
      <p>CGPA: {student.cgpa}</p>

      <div className="actions">
        <button onClick={() => setEditStudent(student)}>Edit</button>
        <button className="delete" onClick={() => deleteStudent(student.id)}>Delete</button>
      </div>
    </div>
  );
}

export default StudentCard;
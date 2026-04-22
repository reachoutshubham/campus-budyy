import StudentCard from "./StudentCard";

function StudentList({ students, deleteStudent, setEditStudent }) {
  return (
    <div>
      {students.length === 0 ? <p>No students found</p> :
        students.map(student => (
          <StudentCard 
            key={student.id}
            student={student}
            deleteStudent={deleteStudent}
            setEditStudent={setEditStudent}
          />
        ))
      }
    </div>
  );
}

export default StudentList;
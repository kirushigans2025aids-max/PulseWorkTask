
function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="list-card">
      <h2>Student Details</h2>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>
                  {student.imageUrl ? (
                    <img
                      src={student.imageUrl}
                      alt={student.name}
                      width="50"
                      height="50"
                      className="profile-image"
                    />
                  ) : (
                    "No image"
                  )}
                </td>

                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.age}</td>

                <td>
                  <button onClick={() => onEdit(student)}>
                    Edit
                  </button>

                  <button onClick={() => onDelete(student._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;


import { useState } from "react";

function StudentForm({
  editingStudent,
  onAddStudent,
  onUpdateStudent,
  onCancel,
}) {
  const [name, setName] = useState(editingStudent?.name || "");
  const [email, setEmail] = useState(editingStudent?.email || "");
  const [age, setAge] = useState(editingStudent?.age || "");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("age", age);
    formData.append("role", editingStudent?.role || "student");

    if (image) {
      formData.append("image", image);
    }

    if (editingStudent) {
      onUpdateStudent(formData);
    } else {
      onAddStudent(formData);
    }

    if (!editingStudent) {
      setName("");
      setEmail("");
      setAge("");
      setImage(null);
      e.target.reset();
    }
  };

  return (
    <div className="form-card">
      <h2>{editingStudent ? "Edit Student" : "Add New Student"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Age</label>
        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          min="1"
          required
        />

        <label>Profile Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        {editingStudent?.imageUrl && (
          <p>Current profile image: {editingStudent.imageUrl}</p>
        )}

        <button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>

        {editingStudent && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default StudentForm;


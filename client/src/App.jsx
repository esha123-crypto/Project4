import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  // Get all students
  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://localhost:5000/students");
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Add new student
  const addStudent = async () => {
    if (name === "" || age === "") {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/students", {
        name,
        age,
      });

      setName("");
      setAge("");

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <h2>Add Student</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button className="add-btn" onClick={addStudent}>
        Add Student
      </button>

      <hr />

      <h2>Student List</h2>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <span>
              {student.name} - {student.age} Years
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteStudent(student.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
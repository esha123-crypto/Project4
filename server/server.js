const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Temporary student data
let students = [
  { id: 1, name: "Ali", age: 20 },
  { id: 2, name: "Sara", age: 22 }
];

// GET all students
app.get("/students", (req, res) => {
  res.json(students);
});

// POST new student
app.post("/students", (req, res) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({
      message: "Name and Age are required"
    });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    age
  };

  students.push(newStudent);

  res.status(201).json(newStudent);
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter(student => student.id !== id);

  res.json({
    message: "Student deleted successfully"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
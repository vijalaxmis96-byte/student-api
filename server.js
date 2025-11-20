const express = require("express");
const fs = require("fs");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(express.json());
app.use(cors());

// File path
const filePath = "./data/students.json";

// ----------------------
// Task 1: Add New Student
// ----------------------
app.post("/api/students", (req, res) => {
  const { name, age, course, year, status } = req.body;

  // Validations
  if (!name || !course || !year) {
    return res.status(400).json({ message: "Name, course, and year are required." });
  }

  if (isNaN(age) || age <= 0) {
    return res.status(400).json({ message: "Age must be a number greater than 0." });
  }

  // Load existing students
  let students = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const newStudent = {
    id: uuidv4(),
    name,
    age,
    course,
    year,
    status: status || "active"
  };

  students.push(newStudent);

  fs.writeFileSync(filePath, JSON.stringify(students, null, 2));

  res.status(201).json(newStudent);
});

// ----------------------
// Task 2: Get All Students
// ----------------------
app.get("/api/students", (req, res) => {
  try {
    const students = JSON.parse(fs.readFileSync(filePath, "utf8"));
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error reading students file." });
  }
});

// Server Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

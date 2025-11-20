const express = require("express");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();
const filePath = "./data/students.json";

// ---------------------------
// POST: Add New Student
// ---------------------------
router.post("/", (req, res) => {
  const { name, age, course, year, status } = req.body;

  // Required field validation
  if (!name || !course || !year) {
    return res.status(400).json({
      message: "Name, course, and year are required."
    });
  }

  // Age validation
  if (isNaN(age) || age <= 0) {
    return res.status(400).json({
      message: "Age must be a number greater than 0."
    });
  }

  // Read current students
  const students = JSON.parse(fs.readFileSync(filePath, "utf8"));

  // Create new student object
  const newStudent = {
    id: uuidv4(),
    name,
    age,
    course,
    year,
    status: status || "active"
  };

  students.push(newStudent);

  // Save updated data
  fs.writeFileSync(filePath, JSON.stringify(students, null, 2));

  res.status(201).json(newStudent);
});

// ---------------------------
// GET: Get All Students
// ---------------------------
router.get("/", (req, res) => {
  try {
    const students = JSON.parse(fs.readFileSync(filePath, "utf8"));
    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: "Error reading students file."
    });
  }
});

module.exports = router;

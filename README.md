# Student Management API

This is a simple backend API for managing student records using Node.js and Express.

---

## 🚀 How to Run the Project Locally

### 1. Install dependencies
npm install

### 2. Start the server
npm start

Server will run on:
http://localhost:3000

---

## 📌 API Endpoints

### ➤ Add a Student (POST)
URL:
http://localhost:3000/api/students

Body (JSON):
{
  "name": "John Doe",
  "age": 20,
  "course": "BCA",
  "year": "2nd"
}

### ➤ Get All Students (GET)
URL:
http://localhost:3000/api/students

---

## 🌐 Deployed API URL
https://your-app-name.onrender.com  
(You will get this after deploying to Render)

---

## 📁 Project Structure

student-api/
│── server.js
│── package.json
│── data/
│     └── students.json
│── README.md

---

## 📝 Features

✔ Add new students  
✔ Validate fields  
✔ Save data in students.json  
✔ Fetch all students  
✔ CORS enabled  
✔ Deployable on Render

---

## 🛠 Challenges Faced

- JSON file path issues  
- CORS configuration  
- Render file writing permissions  
- Auto restart after changes  

---


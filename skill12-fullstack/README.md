# Skill-12: Full-Stack CRUD – Student Management System

**Course:** 24SDCS02 / 24SDCS02E / 24SDCS02P / 24SDCS02L – Full Stack Application Development  
**Department:** CSE, CS&IT, AI&DS

---

## 📌 Overview

A complete full-stack Student Management System with:
- **Backend:** Spring Boot REST API (Java 17, H2 in-memory DB, JPA)
- **Frontend:** React (axios, useState, useEffect, form validation)
- **Operations:** Create, Read, Update, Delete (CRUD) with live UI updates

---

## 🗂️ Repository Structure

```
skill12-fullstack/
├── backend/                          ← Spring Boot project
│   ├── pom.xml
│   └── src/main/java/com/studentapp/
│       ├── StudentManagementApplication.java   ← Entry point
│       ├── model/Student.java                  ← JPA Entity
│       ├── repository/StudentRepository.java   ← Repository Layer
│       ├── service/StudentService.java         ← Service Layer
│       ├── controller/StudentController.java   ← REST Controller
│       └── config/CorsConfig.java              ← CORS setup
│
├── frontend/                         ← React project
│   ├── package.json
│   ├── public/index.html
│   └── src/
│       ├── App.jsx                   ← Root component + state management
│       ├── index.js
│       ├── services/studentService.js ← All axios API calls
│       ├── components/
│       │   ├── AddStudent.jsx        ← Add + Edit form
│       │   └── StudentList.jsx       ← Table with Edit/Delete buttons
│       └── styles/
│           ├── global.css
│           ├── App.css
│           ├── AddStudent.css
│           └── StudentList.css
│
├── .gitignore
└── README.md
```

---

## ✅ Tasks Completed

| Task | Description | Status |
|------|-------------|--------|
| 1a | `POST /students` – Add student | ✅ |
| 1b | `GET /students` – Get all students | ✅ |
| 1c | `PUT /students/{id}` – Update student | ✅ |
| 1d | `DELETE /students/{id}` – Delete student | ✅ |
| 1e | Service layer + Repository layer | ✅ |
| 1f | `@RestController`, `@PostMapping`, `@GetMapping`, `@PutMapping`, `@DeleteMapping` | ✅ |
| 1g | `ResponseEntity` for all responses | ✅ |
| 2  | `StudentList` – axios GET, table display, Edit/Delete buttons | ✅ |
| 3  | `AddStudent` – useState form, axios POST, clear after submit | ✅ |
| 4a | Delete – axios DELETE, remove from UI instantly | ✅ |
| 4b | Update – pre-fill form, axios PUT | ✅ |
| 5  | StudentList auto-updates after add / update / delete | ✅ |
| 6  | GitHub repo with `frontend/` and `backend/` folders | ✅ |

---

## 🚀 How to Run

### Step 1 – Start the Backend (Spring Boot)

```bash
cd backend
./mvnw spring-boot:run
# OR on Windows:
mvnw.cmd spring-boot:run
```

Backend starts at: **http://localhost:8080**

> H2 Console (optional): http://localhost:8080/h2-console  
> JDBC URL: `jdbc:h2:mem:studentdb` | User: `sa` | Password: *(empty)*

---

### Step 2 – Start the Frontend (React)

```bash
cd frontend
npm install
npm start
```

Frontend starts at: **http://localhost:3000**

---

## 🔗 REST API Reference

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `GET` | `/students` | Get all students | — |
| `GET` | `/students/{id}` | Get student by ID | — |
| `POST` | `/students` | Add new student | JSON body |
| `PUT` | `/students/{id}` | Update student | JSON body |
| `DELETE` | `/students/{id}` | Delete student | — |

**Sample Request Body (POST / PUT):**
```json
{
  "name": "Arjun Sharma",
  "email": "arjun@example.com",
  "course": "B.Tech CSE",
  "phone": "+91-98765-43210",
  "department": "CSE"
}
```

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, axios, CSS3 |
| Backend | Spring Boot 3.2, Java 17 |
| Database | H2 (in-memory) |
| ORM | Spring Data JPA / Hibernate |
| Build Tool | Maven |

---

## 🐙 Push to GitHub

```bash
git init
git add .
git commit -m "Skill-12: Full-Stack CRUD – React + Spring Boot"
git branch -M main
git remote add origin https://github.com/<your-username>/skill12-fullstack.git
git push -u origin main
```

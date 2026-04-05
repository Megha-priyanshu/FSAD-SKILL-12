// src/services/studentService.js
// Centralized axios API calls for all student CRUD operations

import axios from 'axios';

// Base URL of the Spring Boot backend
const BASE_URL = 'http://localhost:8080/students';

const studentService = {

  // ─── GET all students ──────────────────────────────────────────
  getAllStudents: () => axios.get(BASE_URL),

  // ─── GET single student by ID ──────────────────────────────────
  getStudentById: (id) => axios.get(`${BASE_URL}/${id}`),

  // ─── POST → Add new student ────────────────────────────────────
  addStudent: (student) => axios.post(BASE_URL, student),

  // ─── PUT → Update existing student ────────────────────────────
  updateStudent: (id, student) => axios.put(`${BASE_URL}/${id}`, student),

  // ─── DELETE → Remove student by ID ────────────────────────────
  deleteStudent: (id) => axios.delete(`${BASE_URL}/${id}`),
};

export default studentService;

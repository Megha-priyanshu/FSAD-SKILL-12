package com.studentapp.controller;

import com.studentapp.model.Student;
import com.studentapp.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * StudentController – Controller Layer (REST API)
 *
 * Exposes CRUD endpoints for student management.
 * All responses are wrapped in ResponseEntity for proper HTTP status codes.
 *
 * Base URL: http://localhost:8080/students
 *
 * Endpoints:
 *   POST   /students        → Add a new student
 *   GET    /students        → Get all students
 *   GET    /students/{id}   → Get student by ID
 *   PUT    /students/{id}   → Update a student
 *   DELETE /students/{id}   → Delete a student
 */
@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:3000")   // Allow React frontend (CORS)
public class StudentController {

    @Autowired
    private StudentService studentService;

    // ─── POST /students ──────────────────────────────────────────────────
    /**
     * Add a new student.
     * Returns 201 CREATED with the saved student object.
     */
    @PostMapping
    public ResponseEntity<?> addStudent(@Valid @RequestBody Student student) {
        try {
            Student saved = studentService.addStudent(student);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
        }
    }

    // ─── GET /students ───────────────────────────────────────────────────
    /**
     * Get all students.
     * Returns 200 OK with a list of all student records.
     */
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> students = studentService.getAllStudents();
        return ResponseEntity.ok(students);
    }

    // ─── GET /students/{id} ──────────────────────────────────────────────
    /**
     * Get a single student by ID.
     * Returns 200 OK if found, 404 NOT FOUND otherwise.
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        return studentService.getStudentById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> {
                    return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
                });
    }

    // ─── PUT /students/{id} ──────────────────────────────────────────────
    /**
     * Update an existing student's details.
     * Returns 200 OK with the updated student, or 404 if not found.
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody Student updatedStudent) {
        try {
            Student updated = studentService.updateStudent(id, updatedStudent);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    // ─── DELETE /students/{id} ───────────────────────────────────────────
    /**
     * Delete a student by ID.
     * Returns 200 OK with a success message, or 404 if not found.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id) {
        try {
            studentService.deleteStudent(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Student with ID " + id + " deleted successfully.");
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }
}

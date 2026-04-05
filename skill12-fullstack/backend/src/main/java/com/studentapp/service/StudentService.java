package com.studentapp.service;

import com.studentapp.model.Student;
import com.studentapp.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * StudentService – Service Layer
 *
 * Contains all business logic for student CRUD operations.
 * The Controller calls this service; the Service calls the Repository.
 *
 * Layered Architecture:
 *   Controller → Service → Repository → Database
 */
@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    // ─── CREATE ───────────────────────────────────────────────────────────
    /**
     * Save a new student to the database.
     * Throws an exception if the email is already registered.
     */
    public Student addStudent(Student student) {
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("A student with email '" + student.getEmail() + "' already exists.");
        }
        return studentRepository.save(student);
    }

    // ─── READ (ALL) ───────────────────────────────────────────────────────
    /**
     * Retrieve all students from the database.
     */
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // ─── READ (BY ID) ─────────────────────────────────────────────────────
    /**
     * Find a single student by their ID.
     */
    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    // ─── UPDATE ───────────────────────────────────────────────────────────
    /**
     * Update an existing student's details.
     * Finds the student by ID, updates the fields, then saves.
     */
    public Student updateStudent(Long id, Student updatedStudent) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with ID: " + id));

        existing.setName(updatedStudent.getName());
        existing.setEmail(updatedStudent.getEmail());
        existing.setCourse(updatedStudent.getCourse());
        existing.setPhone(updatedStudent.getPhone());
        existing.setDepartment(updatedStudent.getDepartment());

        return studentRepository.save(existing);
    }

    // ─── DELETE ───────────────────────────────────────────────────────────
    /**
     * Delete a student by their ID.
     * Throws an exception if the student does not exist.
     */
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new RuntimeException("Student not found with ID: " + id);
        }
        studentRepository.deleteById(id);
    }
}

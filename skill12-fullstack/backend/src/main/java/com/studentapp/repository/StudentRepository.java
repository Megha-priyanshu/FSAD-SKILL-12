package com.studentapp.repository;

import com.studentapp.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * StudentRepository – Repository Layer
 *
 * Extends JpaRepository to get built-in CRUD methods:
 *   save(), findById(), findAll(), deleteById(), existsById(), count() etc.
 *
 * No implementation needed – Spring Data JPA auto-generates it at runtime.
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Custom query method: find student by email (used to check duplicates)
    Optional<Student> findByEmail(String email);

    // Check if a student with this email already exists
    boolean existsByEmail(String email);
}

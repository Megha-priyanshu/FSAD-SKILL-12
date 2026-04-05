package com.studentapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * StudentManagementApplication – Spring Boot Entry Point
 *
 * Run this class to start the backend server on http://localhost:8080
 *
 * Available REST Endpoints:
 *   POST   http://localhost:8080/students
 *   GET    http://localhost:8080/students
 *   GET    http://localhost:8080/students/{id}
 *   PUT    http://localhost:8080/students/{id}
 *   DELETE http://localhost:8080/students/{id}
 *
 * H2 Console (for DB inspection):
 *   http://localhost:8080/h2-console
 *   JDBC URL: jdbc:h2:mem:studentdb
 */
@SpringBootApplication
public class StudentManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentManagementApplication.class, args);
    }
}

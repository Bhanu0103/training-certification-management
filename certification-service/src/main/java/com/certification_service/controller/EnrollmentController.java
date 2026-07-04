package com.certification_service.controller;

import com.certification_service.dto.EnrollRequest;
import com.certification_service.dto.StatusUpdateRequest;
import com.certification_service.model.Enrollment;
import com.certification_service.service.EnrollmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Enrollment>> getAllEnrollments() {
        return ResponseEntity.ok(enrollmentService.getAllEnrollments());
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Enrollment>> getEnrollmentsByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(enrollmentService.getEnrollmentsByEmployee(employeeId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Enrollment> getEnrollmentById(@PathVariable Long id) {
        return ResponseEntity.ok(enrollmentService.getEnrollmentById(id));
    }

    @PostMapping("/enroll")
    public ResponseEntity<Enrollment> enroll(@Valid @RequestBody EnrollRequest request) {
        Enrollment enrollment = enrollmentService.enroll(request.employeeId(), request.courseId());
        return new ResponseEntity<>(enrollment, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Enrollment> updateStatus(@PathVariable Long id, @Valid @RequestBody StatusUpdateRequest request) {
        Enrollment updated = enrollmentService.updateStatus(id, request.completionStatus());
        return ResponseEntity.ok(updated);
    }
}

package com.certification_service.service;

import com.certification_service.client.CourseClient;
import com.certification_service.dto.CourseDto;
import com.certification_service.exception.BadRequestException;
import com.certification_service.exception.ResourceNotFoundException;
import com.certification_service.model.Enrollment;
import com.certification_service.repository.EnrollmentRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Slf4j
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseClient courseClient;
    private final CertificateService certificateService;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public EnrollmentService(EnrollmentRepository enrollmentRepository,
                             CourseClient courseClient,
                             CertificateService certificateService,
                             KafkaTemplate<String, String> kafkaTemplate) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseClient = courseClient;
        this.certificateService = certificateService;
        this.kafkaTemplate = kafkaTemplate;
    }

    public List<Enrollment> getAllEnrollments() {
        return enrollmentRepository.findAll();
    }

    public List<Enrollment> getEnrollmentsByEmployee(Long employeeId) {
        return enrollmentRepository.findByEmployeeId(employeeId);
    }

    public Enrollment getEnrollmentById(Long id) {
        return enrollmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found with id: " + id));
    }

    @Transactional
    @CircuitBreaker(name = "courseEnrollCB", fallbackMethod = "enrollFallback")
    public Enrollment enroll(Long employeeId, Long courseId) {
        // 1. Check duplicate enrollment
        if (enrollmentRepository.existsByEmployeeIdAndCourseId(employeeId, courseId)) {
            throw new BadRequestException("Employee is already enrolled in this course");
        }

        // 2. Fetch course capacity and status
        log.info("Fetching course details via Feign for courseId: {}", courseId);
        CourseDto course = courseClient.getCourseById(courseId);
        if (course == null) {
            throw new ResourceNotFoundException("Course not found with id: " + courseId);
        }

        if (!"ACTIVE".equalsIgnoreCase(course.status())) {
            throw new BadRequestException("Cannot enroll in an inactive course");
        }

        // 3. Check capacity limit
        Long currentEnrolled = enrollmentRepository.countByCourseId(courseId);
        if (currentEnrolled >= course.maxParticipants()) {
            throw new BadRequestException("Enrollment failed: Course has reached its maximum capacity of " + course.maxParticipants() + " participants.");
        }

        // 4. Create and save enrollment
        Enrollment enrollment = Enrollment.builder()
                .employeeId(employeeId)
                .courseId(courseId)
                .completionStatus("ENROLLED")
                .build();

        Enrollment saved = enrollmentRepository.save(enrollment);
        log.info("Employee {} successfully enrolled in course {}", employeeId, courseId);

        // 5. Send Kafka notification event
        try {
            String message = String.format("{\"employeeId\": %d, \"courseId\": %d, \"status\": \"ENROLLED\"}", employeeId, courseId);
            kafkaTemplate.send("enrollment-events", message);
            log.info("Sent Kafka enrollment-event notification for employee: {}", employeeId);
        } catch (Exception e) {
            log.error("Failed to send Kafka enrollment event: {}", e.getMessage());
        }

        return saved;
    }

    // Fallback for enrollment if Course Service is unavailable
    public Enrollment enrollFallback(Long employeeId, Long courseId, Throwable t) {
        log.warn("Course service is down. Enrolling employee {} in course {} without capacity checks. Error: {}", employeeId, courseId, t.getMessage());
        
        if (enrollmentRepository.existsByEmployeeIdAndCourseId(employeeId, courseId)) {
            throw new BadRequestException("Employee is already enrolled in this course");
        }

        Enrollment enrollment = Enrollment.builder()
                .employeeId(employeeId)
                .courseId(courseId)
                .completionStatus("ENROLLED")
                .build();

        return enrollmentRepository.save(enrollment);
    }

    @Transactional
    public Enrollment updateStatus(Long enrollmentId, String status) {
        Enrollment enrollment = getEnrollmentById(enrollmentId);
        String previousStatus = enrollment.getCompletionStatus();
        String newStatus = status.toUpperCase();
        
        enrollment.setCompletionStatus(newStatus);
        Enrollment saved = enrollmentRepository.save(enrollment);
        
        log.info("Updated enrollment {} status from {} to {}", enrollmentId, previousStatus, newStatus);

        // Auto-issue certificate if status transitions to COMPLETED
        if ("COMPLETED".equals(newStatus) && !"COMPLETED".equals(previousStatus)) {
            log.info("Auto-issuing certificate for employee {} and course {}", enrollment.getEmployeeId(), enrollment.getCourseId());
            certificateService.issueCertificate(enrollment.getEmployeeId(), enrollment.getCourseId());
        }

        return saved;
    }
}

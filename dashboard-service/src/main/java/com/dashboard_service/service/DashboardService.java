package com.dashboard_service.service;

import com.dashboard_service.client.CertificationClient;
import com.dashboard_service.client.CourseClient;
import com.dashboard_service.dto.CertificateDto;
import com.dashboard_service.dto.CourseDto;
import com.dashboard_service.dto.DashboardMetricsDto;
import com.dashboard_service.dto.EnrollmentDto;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Slf4j
public class DashboardService {

    private final CourseClient courseClient;
    private final CertificationClient certificationClient;

    public DashboardService(CourseClient courseClient, CertificationClient certificationClient) {
        this.courseClient = courseClient;
        this.certificationClient = certificationClient;
    }

    @CircuitBreaker(name = "dashboardMetricsCB", fallbackMethod = "getMetricsFallback")
    public DashboardMetricsDto getMetrics() {
        log.info("Aggregating dashboard metrics from microservices...");
        
        List<CourseDto> courses = courseClient.getAllCourses();
        List<EnrollmentDto> enrollments = certificationClient.getAllEnrollments();
        List<CertificateDto> certificates = certificationClient.getAllCertificates();

        long totalCourses = courses.size();
        long activeCourses = courses.stream()
                .filter(c -> "ACTIVE".equalsIgnoreCase(c.status()))
                .count();

        long totalEnrollments = enrollments.size();
        long certificatesIssued = certificates.size();

        Map<String, Long> enrollmentsByStatus = enrollments.stream()
                .collect(Collectors.groupingBy(
                        e -> e.completionStatus() != null ? e.completionStatus().toUpperCase() : "UNKNOWN",
                        Collectors.counting()
                ));

        // Ensure common statuses are populated
        List.of("ENROLLED", "IN_PROGRESS", "COMPLETED", "NOT_COMPLETED").forEach(status -> {
            enrollmentsByStatus.putIfAbsent(status, 0L);
        });

        return new DashboardMetricsDto(
                totalCourses,
                activeCourses,
                totalEnrollments,
                certificatesIssued,
                enrollmentsByStatus
        );
    }

    // Fallback logic if any call fails
    public DashboardMetricsDto getMetricsFallback(Throwable t) {
        log.warn("Dashboard service fallback triggered: failed to aggregate metrics. Reason: {}", t.getMessage());
        Map<String, Long> emptyStatusMap = new HashMap<>();
        List.of("ENROLLED", "IN_PROGRESS", "COMPLETED", "NOT_COMPLETED").forEach(status -> {
            emptyStatusMap.put(status, 0L);
        });
        return new DashboardMetricsDto(0, 0, 0, 0, emptyStatusMap);
    }
}

package com.dashboard_service.dto;

import java.util.Map;

public record DashboardMetricsDto(
    long totalCourses,
    long activeCourses,
    long totalEnrollments,
    long certificatesIssued,
    Map<String, Long> enrollmentsByStatus
) {}

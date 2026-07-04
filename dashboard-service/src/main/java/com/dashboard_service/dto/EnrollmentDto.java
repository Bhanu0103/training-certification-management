package com.dashboard_service.dto;

public record EnrollmentDto(
    Long enrollmentId,
    Long employeeId,
    Long courseId,
    String completionStatus
) {}

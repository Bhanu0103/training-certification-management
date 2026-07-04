package com.dashboard_service.dto;

public record CertificateDto(
    Long certificateId,
    Long employeeId,
    Long courseId
) {}

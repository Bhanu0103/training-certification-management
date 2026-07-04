package com.certification_service.dto;

import jakarta.validation.constraints.NotNull;

public record EnrollRequest(
    @NotNull(message = "Employee ID is required")
    Long employeeId,

    @NotNull(message = "Course ID is required")
    Long courseId
) {}

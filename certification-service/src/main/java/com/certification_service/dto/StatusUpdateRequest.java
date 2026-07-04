package com.certification_service.dto;

import jakarta.validation.constraints.NotBlank;

public record StatusUpdateRequest(
    @NotBlank(message = "Completion status is required")
    String completionStatus
) {}

package com.certification_service.dto;

public record EmployeeDto(
    Long employeeId,
    String name,
    String email,
    String department
) {}

package com.auth_service.dto;

public record EmployeeDto(
    Long employeeId,
    String name,
    String email,
    String department,
    String role
) {}

package com.auth_service.dto;

public record AuthResponse(
    String token,
    Long employeeId,
    String name,
    String email,
    String role
) {}

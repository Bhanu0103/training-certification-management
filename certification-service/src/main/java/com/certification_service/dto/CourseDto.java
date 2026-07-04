package com.certification_service.dto;

public record CourseDto(
    Long courseId,
    String courseTitle,
    String category,
    String status,
    Integer maxParticipants
) {}

package com.scheduling_service.dto;

public record CourseDto(
    Long courseId,
    String courseTitle,
    String category,
    String trainerName,
    String status,
    Integer maxParticipants
) {}

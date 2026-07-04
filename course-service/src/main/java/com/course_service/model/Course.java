package com.course_service.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "course")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "course_id")
    private Long courseId;

    @Column(name = "course_title", nullable = false)
    private String courseTitle;

    @Column(nullable = false)
    private String category;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "trainer_name")
    private String trainerName;

    private String duration;

    @Column(name = "difficulty_level")
    private String difficultyLevel; // 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'

    @Column(nullable = false)
    private String status; // 'ACTIVE', 'INACTIVE'

    @Column(name = "max_participants", nullable = false)
    private Integer maxParticipants;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) {
            status = "ACTIVE";
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Constructors
    public Course() {}

    public Course(Long courseId, String courseTitle, String category, String description, String trainerName, String duration, String difficultyLevel, String status, Integer maxParticipants, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.courseId = courseId;
        this.courseTitle = courseTitle;
        this.category = category;
        this.description = description;
        this.trainerName = trainerName;
        this.duration = duration;
        this.difficultyLevel = difficultyLevel;
        this.status = status;
        this.maxParticipants = maxParticipants;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters and Setters
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public String getCourseTitle() { return courseTitle; }
    public void setCourseTitle(String courseTitle) { this.courseTitle = courseTitle; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getTrainerName() { return trainerName; }
    public void setTrainerName(String trainerName) { this.trainerName = trainerName; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public String getDifficultyLevel() { return difficultyLevel; }
    public void setDifficultyLevel(String difficultyLevel) { this.difficultyLevel = difficultyLevel; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Integer getMaxParticipants() { return maxParticipants; }
    public void setMaxParticipants(Integer maxParticipants) { this.maxParticipants = maxParticipants; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Manual Builder Pattern for compatibility
    public static CourseBuilder builder() {
        return new CourseBuilder();
    }

    public static class CourseBuilder {
        private Long courseId;
        private String courseTitle;
        private String category;
        private String description;
        private String trainerName;
        private String duration;
        private String difficultyLevel;
        private String status;
        private Integer maxParticipants;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public CourseBuilder courseId(Long courseId) { this.courseId = courseId; return this; }
        public CourseBuilder courseTitle(String courseTitle) { this.courseTitle = courseTitle; return this; }
        public CourseBuilder category(String category) { this.category = category; return this; }
        public CourseBuilder description(String description) { this.description = description; return this; }
        public CourseBuilder trainerName(String trainerName) { this.trainerName = trainerName; return this; }
        public CourseBuilder duration(String duration) { this.duration = duration; return this; }
        public CourseBuilder difficultyLevel(String difficultyLevel) { this.difficultyLevel = difficultyLevel; return this; }
        public CourseBuilder status(String status) { this.status = status; return this; }
        public CourseBuilder maxParticipants(Integer maxParticipants) { this.maxParticipants = maxParticipants; return this; }
        public CourseBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public CourseBuilder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Course build() {
            return new Course(courseId, courseTitle, category, description, trainerName, duration, difficultyLevel, status, maxParticipants, createdAt, updatedAt);
        }
    }
}

package com.scheduling_service.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

@Entity
@Table(name = "training_schedule")
public class TrainingSchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "schedule_id")
    private Long scheduleId;

    @Column(name = "course_id", nullable = false)
    private Long courseId; // Logical reference to Course service

    @Column(name = "training_date", nullable = false)
    private LocalDate trainingDate;

    @Column(name = "start_time", nullable = false)
    private LocalTime startTime;

    @Column(name = "end_time", nullable = false)
    private LocalTime endTime;

    @Column(nullable = false)
    private String trainer;

    @Column(name = "training_mode", nullable = false)
    private String trainingMode; // 'ONLINE', 'OFFLINE'

    @Column(name = "meeting_link_or_venue")
    private String meetingLinkOrVenue;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Constructors
    public TrainingSchedule() {}

    public TrainingSchedule(Long scheduleId, Long courseId, LocalDate trainingDate, LocalTime startTime, LocalTime endTime, String trainer, String trainingMode, String meetingLinkOrVenue, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.scheduleId = scheduleId;
        this.courseId = courseId;
        this.trainingDate = trainingDate;
        this.startTime = startTime;
        this.endTime = endTime;
        this.trainer = trainer;
        this.trainingMode = trainingMode;
        this.meetingLinkOrVenue = meetingLinkOrVenue;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters and Setters
    public Long getScheduleId() { return scheduleId; }
    public void setScheduleId(Long scheduleId) { this.scheduleId = scheduleId; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public LocalDate getTrainingDate() { return trainingDate; }
    public void setTrainingDate(LocalDate trainingDate) { this.trainingDate = trainingDate; }

    public LocalTime getStartTime() { return startTime; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }

    public LocalTime getEndTime() { return endTime; }
    public void setEndTime(LocalTime endTime) { this.endTime = endTime; }

    public String getTrainer() { return trainer; }
    public void setTrainer(String trainer) { this.trainer = trainer; }

    public String getTrainingMode() { return trainingMode; }
    public void setTrainingMode(String trainingMode) { this.trainingMode = trainingMode; }

    public String getMeetingLinkOrVenue() { return meetingLinkOrVenue; }
    public void setMeetingLinkOrVenue(String meetingLinkOrVenue) { this.meetingLinkOrVenue = meetingLinkOrVenue; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Manual Builder Pattern for compatibility
    public static TrainingScheduleBuilder builder() {
        return new TrainingScheduleBuilder();
    }

    public static class TrainingScheduleBuilder {
        private Long scheduleId;
        private Long courseId;
        private LocalDate trainingDate;
        private LocalTime startTime;
        private LocalTime endTime;
        private String trainer;
        private String trainingMode;
        private String meetingLinkOrVenue;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public TrainingScheduleBuilder scheduleId(Long scheduleId) { this.scheduleId = scheduleId; return this; }
        public TrainingScheduleBuilder courseId(Long courseId) { this.courseId = courseId; return this; }
        public TrainingScheduleBuilder trainingDate(LocalDate trainingDate) { this.trainingDate = trainingDate; return this; }
        public TrainingScheduleBuilder startTime(LocalTime startTime) { this.startTime = startTime; return this; }
        public TrainingScheduleBuilder endTime(LocalTime endTime) { this.endTime = endTime; return this; }
        public TrainingScheduleBuilder trainer(String trainer) { this.trainer = trainer; return this; }
        public TrainingScheduleBuilder trainingMode(String trainingMode) { this.trainingMode = trainingMode; return this; }
        public TrainingScheduleBuilder meetingLinkOrVenue(String meetingLinkOrVenue) { this.meetingLinkOrVenue = meetingLinkOrVenue; return this; }
        public TrainingScheduleBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public TrainingScheduleBuilder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public TrainingSchedule build() {
            return new TrainingSchedule(scheduleId, courseId, trainingDate, startTime, endTime, trainer, trainingMode, meetingLinkOrVenue, createdAt, updatedAt);
        }
    }
}

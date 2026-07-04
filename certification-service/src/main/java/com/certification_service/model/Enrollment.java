package com.certification_service.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "enrollment", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"employee_id", "course_id"})
})
public class Enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "enrollment_id")
    private Long enrollmentId;

    @Column(name = "employee_id", nullable = false)
    private Long employeeId; // Logical reference to Auth service

    @Column(name = "course_id", nullable = false)
    private Long courseId; // Logical reference to Course service

    @Column(name = "enrollment_date")
    private LocalDateTime enrollmentDate;

    @Column(name = "completion_status", nullable = false)
    private String completionStatus; // 'ENROLLED', 'IN_PROGRESS', 'COMPLETED', 'NOT_COMPLETED'

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (enrollmentDate == null) {
            enrollmentDate = LocalDateTime.now();
        }
        if (completionStatus == null) {
            completionStatus = "ENROLLED";
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Constructors
    public Enrollment() {}

    public Enrollment(Long enrollmentId, Long employeeId, Long courseId, LocalDateTime enrollmentDate, String completionStatus, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.enrollmentId = enrollmentId;
        this.employeeId = employeeId;
        this.courseId = courseId;
        this.enrollmentDate = enrollmentDate;
        this.completionStatus = completionStatus;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters and Setters
    public Long getEnrollmentId() { return enrollmentId; }
    public void setEnrollmentId(Long enrollmentId) { this.enrollmentId = enrollmentId; }

    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public LocalDateTime getEnrollmentDate() { return enrollmentDate; }
    public void setEnrollmentDate(LocalDateTime enrollmentDate) { this.enrollmentDate = enrollmentDate; }

    public String getCompletionStatus() { return completionStatus; }
    public void setCompletionStatus(String completionStatus) { this.completionStatus = completionStatus; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Manual Builder Pattern for compatibility
    public static EnrollmentBuilder builder() {
        return new EnrollmentBuilder();
    }

    public static class EnrollmentBuilder {
        private Long enrollmentId;
        private Long employeeId;
        private Long courseId;
        private LocalDateTime enrollmentDate;
        private String completionStatus;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public EnrollmentBuilder enrollmentId(Long enrollmentId) { this.enrollmentId = enrollmentId; return this; }
        public EnrollmentBuilder employeeId(Long employeeId) { this.employeeId = employeeId; return this; }
        public EnrollmentBuilder courseId(Long courseId) { this.courseId = courseId; return this; }
        public EnrollmentBuilder enrollmentDate(LocalDateTime enrollmentDate) { this.enrollmentDate = enrollmentDate; return this; }
        public EnrollmentBuilder completionStatus(String completionStatus) { this.completionStatus = completionStatus; return this; }
        public EnrollmentBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public EnrollmentBuilder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Enrollment build() {
            return new Enrollment(enrollmentId, employeeId, courseId, enrollmentDate, completionStatus, createdAt, updatedAt);
        }
    }
}

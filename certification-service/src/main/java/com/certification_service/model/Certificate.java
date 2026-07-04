package com.certification_service.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "certificate")
public class Certificate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "certificate_id")
    private Long certificateId;

    @Column(name = "employee_id", nullable = false)
    private Long employeeId; // Logical reference to Auth service

    @Column(name = "course_id", nullable = false)
    private Long courseId; // Logical reference to Course service

    @Column(name = "issue_date", nullable = false)
    private LocalDate issueDate;

    @Column(name = "certificate_number", nullable = false, unique = true)
    private String certificateNumber;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (issueDate == null) {
            issueDate = LocalDate.now();
        }
    }

    // Constructors
    public Certificate() {}

    public Certificate(Long certificateId, Long employeeId, Long courseId, LocalDate issueDate, String certificateNumber, LocalDateTime createdAt) {
        this.certificateId = certificateId;
        this.employeeId = employeeId;
        this.courseId = courseId;
        this.issueDate = issueDate;
        this.certificateNumber = certificateNumber;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public Long getCertificateId() { return certificateId; }
    public void setCertificateId(Long certificateId) { this.certificateId = certificateId; }

    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public LocalDate getIssueDate() { return issueDate; }
    public void setIssueDate(LocalDate issueDate) { this.issueDate = issueDate; }

    public String getCertificateNumber() { return certificateNumber; }
    public void setCertificateNumber(String certificateNumber) { this.certificateNumber = certificateNumber; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    // Manual Builder Pattern for compatibility
    public static CertificateBuilder builder() {
        return new CertificateBuilder();
    }

    public static class CertificateBuilder {
        private Long certificateId;
        private Long employeeId;
        private Long courseId;
        private LocalDate issueDate;
        private String certificateNumber;
        private LocalDateTime createdAt;

        public CertificateBuilder certificateId(Long certificateId) { this.certificateId = certificateId; return this; }
        public CertificateBuilder employeeId(Long employeeId) { this.employeeId = employeeId; return this; }
        public CertificateBuilder courseId(Long courseId) { this.courseId = courseId; return this; }
        public CertificateBuilder issueDate(LocalDate issueDate) { this.issueDate = issueDate; return this; }
        public CertificateBuilder certificateNumber(String certificateNumber) { this.certificateNumber = certificateNumber; return this; }
        public CertificateBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public Certificate build() {
            return new Certificate(certificateId, employeeId, courseId, issueDate, certificateNumber, createdAt);
        }
    }
}

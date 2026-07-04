package com.certification_service.repository;

import com.certification_service.model.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CertificateRepository extends JpaRepository<Certificate, Long> {
    Optional<Certificate> findByEmployeeIdAndCourseId(Long employeeId, Long courseId);
    List<Certificate> findByEmployeeId(Long employeeId);
    Optional<Certificate> findByCertificateNumber(String certificateNumber);
}

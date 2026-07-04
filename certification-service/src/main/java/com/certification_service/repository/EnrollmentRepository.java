package com.certification_service.repository;

import com.certification_service.model.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    Optional<Enrollment> findByEmployeeIdAndCourseId(Long employeeId, Long courseId);
    List<Enrollment> findByEmployeeId(Long employeeId);
    Long countByCourseId(Long courseId);
    boolean existsByEmployeeIdAndCourseId(Long employeeId, Long courseId);
}

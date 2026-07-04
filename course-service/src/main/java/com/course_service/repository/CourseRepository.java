package com.course_service.repository;

import com.course_service.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByStatus(String status);
    List<Course> findByCourseTitleContainingIgnoreCaseOrCategoryContainingIgnoreCase(String title, String category);
}

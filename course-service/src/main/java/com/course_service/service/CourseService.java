package com.course_service.service;

import com.course_service.exception.ResourceNotFoundException;
import com.course_service.model.Course;
import com.course_service.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public List<Course> getActiveCourses() {
        return courseRepository.findByStatus("ACTIVE");
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    @Transactional
    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }

    @Transactional
    public Course updateCourse(Long id, Course courseDetails) {
        Course course = getCourseById(id);
        course.setCourseTitle(courseDetails.getCourseTitle());
        course.setCategory(courseDetails.getCategory());
        course.setDescription(courseDetails.getDescription());
        course.setTrainerName(courseDetails.getTrainerName());
        course.setDuration(courseDetails.getDuration());
        course.setDifficultyLevel(courseDetails.getDifficultyLevel());
        course.setStatus(courseDetails.getStatus());
        course.setMaxParticipants(courseDetails.getMaxParticipants());
        return courseRepository.save(course);
    }

    @Transactional
    public void deleteCourse(Long id) {
        Course course = getCourseById(id);
        courseRepository.delete(course);
    }

    @Transactional
    public Course patchCourseStatus(Long id, String status) {
        Course course = getCourseById(id);
        course.setStatus(status.toUpperCase());
        return courseRepository.save(course);
    }

    public List<Course> searchCourses(String query) {
        return courseRepository.findByCourseTitleContainingIgnoreCaseOrCategoryContainingIgnoreCase(query, query);
    }
}

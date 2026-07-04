package com.scheduling_service.service;

import com.scheduling_service.client.CourseClient;
import com.scheduling_service.dto.CourseDto;
import com.scheduling_service.exception.BadRequestException;
import com.scheduling_service.exception.ResourceNotFoundException;
import com.scheduling_service.model.TrainingSchedule;
import com.scheduling_service.repository.TrainingScheduleRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Slf4j
public class SchedulingService {

    private final TrainingScheduleRepository scheduleRepository;
    private final CourseClient courseClient;

    public SchedulingService(TrainingScheduleRepository scheduleRepository, CourseClient courseClient) {
        this.scheduleRepository = scheduleRepository;
        this.courseClient = courseClient;
    }

    public List<TrainingSchedule> getAllSchedules() {
        return scheduleRepository.findAll();
    }

    public TrainingSchedule getScheduleById(Long id) {
        return scheduleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Schedule not found with id: " + id));
    }

    public List<TrainingSchedule> getSchedulesByCourseId(Long courseId) {
        return scheduleRepository.findByCourseId(courseId);
    }

    @Transactional
    @CircuitBreaker(name = "courseServiceCB", fallbackMethod = "createScheduleFallback")
    public TrainingSchedule createSchedule(TrainingSchedule schedule) {
        log.info("Checking course existence for courseId: {}", schedule.getCourseId());
        CourseDto course = courseClient.getCourseById(schedule.getCourseId());
        if (course == null) {
            throw new ResourceNotFoundException("Course not found with id: " + schedule.getCourseId());
        }
        if ("INACTIVE".equalsIgnoreCase(course.status())) {
            throw new BadRequestException("Cannot schedule sessions for an inactive course");
        }
        return scheduleRepository.save(schedule);
    }

    // Fallback for circuit breaker
    public TrainingSchedule createScheduleFallback(TrainingSchedule schedule, Throwable t) {
        log.warn("Course service is down. Proceeding to save schedule without verification. Error: {}", t.getMessage());
        // In a real-world scenario, we might fail or allow saving pending verification.
        // Let's assume we proceed but log a warning.
        return scheduleRepository.save(schedule);
    }

    @Transactional
    public TrainingSchedule updateSchedule(Long id, TrainingSchedule details) {
        TrainingSchedule schedule = getScheduleById(id);
        
        // Logical course validation
        try {
            CourseDto course = courseClient.getCourseById(details.getCourseId());
            if (course == null) {
                throw new ResourceNotFoundException("Course not found with id: " + details.getCourseId());
            }
        } catch (Exception e) {
            log.warn("Failed to verify course existence due to: {}", e.getMessage());
        }

        schedule.setCourseId(details.getCourseId());
        schedule.setTrainingDate(details.getTrainingDate());
        schedule.setStartTime(details.getStartTime());
        schedule.setEndTime(details.getEndTime());
        schedule.setTrainer(details.getTrainer());
        schedule.setTrainingMode(details.getTrainingMode());
        schedule.setMeetingLinkOrVenue(details.getMeetingLinkOrVenue());
        
        return scheduleRepository.save(schedule);
    }

    @Transactional
    public void deleteSchedule(Long id) {
        TrainingSchedule schedule = getScheduleById(id);
        scheduleRepository.delete(schedule);
    }
}

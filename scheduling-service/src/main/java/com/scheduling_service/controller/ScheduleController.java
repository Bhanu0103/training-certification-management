package com.scheduling_service.controller;

import com.scheduling_service.model.TrainingSchedule;
import com.scheduling_service.service.SchedulingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/schedules")
public class ScheduleController {

    private final SchedulingService schedulingService;

    public ScheduleController(SchedulingService schedulingService) {
        this.schedulingService = schedulingService;
    }

    @GetMapping
    public ResponseEntity<List<TrainingSchedule>> getAllSchedules() {
        return ResponseEntity.ok(schedulingService.getAllSchedules());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TrainingSchedule> getScheduleById(@PathVariable Long id) {
        return ResponseEntity.ok(schedulingService.getScheduleById(id));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<TrainingSchedule>> getSchedulesByCourseId(@PathVariable Long courseId) {
        return ResponseEntity.ok(schedulingService.getSchedulesByCourseId(courseId));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TrainingSchedule> createSchedule(@Valid @RequestBody TrainingSchedule schedule) {
        TrainingSchedule created = schedulingService.createSchedule(schedule);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TrainingSchedule> updateSchedule(@PathVariable Long id, @Valid @RequestBody TrainingSchedule scheduleDetails) {
        TrainingSchedule updated = schedulingService.updateSchedule(id, scheduleDetails);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteSchedule(@PathVariable Long id) {
        schedulingService.deleteSchedule(id);
        return ResponseEntity.noContent().build();
    }
}

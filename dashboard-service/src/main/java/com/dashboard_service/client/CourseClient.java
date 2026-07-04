package com.dashboard_service.client;

import com.dashboard_service.dto.CourseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@FeignClient(name = "course-service", path = "/api/courses")
public interface CourseClient {

    @GetMapping
    List<CourseDto> getAllCourses();
}

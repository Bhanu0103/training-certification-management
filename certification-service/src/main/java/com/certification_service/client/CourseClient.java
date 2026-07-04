package com.certification_service.client;

import com.certification_service.dto.CourseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "course-service", path = "/api/courses")
public interface CourseClient {

    @GetMapping("/{id}")
    CourseDto getCourseById(@PathVariable("id") Long id);
}

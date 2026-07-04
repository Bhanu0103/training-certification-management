package com.dashboard_service.client;

import com.dashboard_service.dto.CertificateDto;
import com.dashboard_service.dto.EnrollmentDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@FeignClient(name = "certification-service")
public interface CertificationClient {

    @GetMapping("/api/enrollments")
    List<EnrollmentDto> getAllEnrollments();

    @GetMapping("/api/certificates/history")
    List<CertificateDto> getAllCertificates();
}

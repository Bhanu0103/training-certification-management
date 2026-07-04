package com.certification_service.service;

import com.certification_service.client.AuthClient;
import com.certification_service.client.CourseClient;
import com.certification_service.dto.CourseDto;
import com.certification_service.dto.EmployeeDto;
import com.certification_service.exception.BadRequestException;
import com.certification_service.exception.ResourceNotFoundException;
import com.certification_service.model.Certificate;
import com.certification_service.repository.CertificateRepository;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
@Slf4j
public class CertificateService {

    private final CertificateRepository certificateRepository;
    private final AuthClient authClient;
    private final CourseClient courseClient;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public CertificateService(CertificateRepository certificateRepository,
                              AuthClient authClient,
                              CourseClient courseClient,
                              KafkaTemplate<String, String> kafkaTemplate) {
        this.certificateRepository = certificateRepository;
        this.authClient = authClient;
        this.courseClient = courseClient;
        this.kafkaTemplate = kafkaTemplate;
    }

    public List<Certificate> getAllCertificates() {
        return certificateRepository.findAll();
    }

    public List<Certificate> getCertificatesByEmployee(Long employeeId) {
        return certificateRepository.findByEmployeeId(employeeId);
    }

    public Certificate getCertificateById(Long id) {
        return certificateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Certificate not found with id: " + id));
    }

    @Transactional
    public Certificate issueCertificate(Long employeeId, Long courseId) {
        // Prevent duplicate certificate issuance
        if (certificateRepository.findByEmployeeIdAndCourseId(employeeId, courseId).isPresent()) {
            log.info("Certificate already issued for employeeId: {}, courseId: {}", employeeId, courseId);
            return certificateRepository.findByEmployeeIdAndCourseId(employeeId, courseId).get();
        }

        String certificateNumber = "CERT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        Certificate certificate = Certificate.builder()
                .employeeId(employeeId)
                .courseId(courseId)
                .issueDate(LocalDate.now())
                .certificateNumber(certificateNumber)
                .build();

        Certificate saved = certificateRepository.save(certificate);
        log.info("Issued certificate: {} for employee: {}", certificateNumber, employeeId);

        // Send Kafka event notification
        try {
            String message = String.format("{\"employeeId\": %d, \"courseId\": %d, \"certificateNumber\": \"%s\", \"issueDate\": \"%s\"}",
                    employeeId, courseId, certificateNumber, LocalDate.now().toString());
            kafkaTemplate.send("certificate-events", message);
            log.info("Sent Kafka certificate-event notification for certificate: {}", certificateNumber);
        } catch (Exception e) {
            log.error("Failed to send Kafka notification: {}", e.getMessage());
        }

        return saved;
    }

    @CircuitBreaker(name = "certificatePdfCB", fallbackMethod = "generateCertificatePdfFallback")
    public byte[] generateCertificatePdf(Long certificateId) {
        Certificate certificate = getCertificateById(certificateId);
        
        // Fetch details from other services
        EmployeeDto employee = authClient.getEmployeeById(certificate.getEmployeeId());
        CourseDto course = courseClient.getCourseById(certificate.getCourseId());

        if (employee == null || course == null) {
            throw new BadRequestException("Cannot generate PDF: Employee or Course details are unavailable");
        }

        return buildPdf(employee.name(), course.courseTitle(), certificate.getCertificateNumber(), certificate.getIssueDate());
    }

    // Fallback if Feign client fails
    public byte[] generateCertificatePdfFallback(Long certificateId, Throwable t) {
        log.warn("Feign call failed, generating certificate PDF with fallback details. Error: {}", t.getMessage());
        Certificate certificate = getCertificateById(certificateId);
        return buildPdf("Valued Employee", "Completed Course", certificate.getCertificateNumber(), certificate.getIssueDate());
    }

    private byte[] buildPdf(String employeeName, String courseTitle, String certNo, LocalDate issueDate) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4.rotate());
        
        try {
            PdfWriter.getInstance(document, out);
            document.open();
            
            // Add a beautiful gold border (simulated via spacing & styling)
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 36, new Color(40, 53, 147));
            Font subTitleFont = FontFactory.getFont(FontFactory.HELVETICA, 18, Color.DARK_GRAY);
            Font nameFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 28, new Color(197, 160, 89)); // Gold tone
            Font courseFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 22, Color.BLACK);
            Font metaFont = FontFactory.getFont(FontFactory.HELVETICA, 12, Color.GRAY);

            Paragraph title = new Paragraph("\n\nCERTIFICATE OF COMPLETION", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);

            Paragraph presentedText = new Paragraph("\nThis certificate is proudly presented to", subTitleFont);
            presentedText.setAlignment(Element.ALIGN_CENTER);
            document.add(presentedText);

            Paragraph name = new Paragraph("\n" + employeeName, nameFont);
            name.setAlignment(Element.ALIGN_CENTER);
            document.add(name);

            Paragraph bodyText = new Paragraph("\nfor successfully completing the training program", subTitleFont);
            bodyText.setAlignment(Element.ALIGN_CENTER);
            document.add(bodyText);

            Paragraph course = new Paragraph("\n\"" + courseTitle + "\"", courseFont);
            course.setAlignment(Element.ALIGN_CENTER);
            document.add(course);

            Paragraph footer = new Paragraph(
                    String.format("\n\n\n\n\nCertificate Number: %s      |      Issue Date: %s", 
                            certNo, issueDate.format(DateTimeFormatter.ofPattern("dd MMMM yyyy"))), 
                    metaFont);
            footer.setAlignment(Element.ALIGN_CENTER);
            document.add(footer);
            
            document.close();
        } catch (Exception e) {
            log.error("PDF generation failed: {}", e.getMessage());
            throw new BadRequestException("PDF generation failed");
        }
        
        return out.toByteArray();
    }
}

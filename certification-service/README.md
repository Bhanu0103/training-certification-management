# Certification Service

Manages employee registrations, training grading status, and certificate credentials. Integrates with **OpenPDF** for landscape credential PDF exports and **Kafka** for issuing registration/completion message notifications.

---

## ⚙️ Configuration Details
- **Port**: `8084`
- **Database**: MySQL `certification_db`
- **Database Tables**: `enrollment`, `certificate`
- **Kafka Topics**: `enrollment-events`, `certificate-events`

---

## 🔑 REST API Endpoints

### 1. Enroll Employee
- **Path**: `POST /api/enrollments/enroll`
- **Payload**:
  ```json
  {
    "employeeId": 1,
    "courseId": 2
  }
  ```
- **Constraints**:
  - Rejects if already enrolled.
  - Queries `course-service` via Feign. Rejects if course capacity is exceeded or if course status is `INACTIVE`.
  - Fires Kafka event on topic `enrollment-events`.

### 2. Update Progress/Grade Status (Admin Only)
- **Path**: `PUT /api/enrollments/{id}/status`
- **Security**: Requires JWT with `ROLE_ADMIN`.
- **Payload**:
  ```json
  {
    "completionStatus": "COMPLETED" // 'ENROLLED', 'IN_PROGRESS', 'COMPLETED', 'NOT_COMPLETED'
  }
  ```
- **Logic**: Transitioning to `COMPLETED` auto-triggers `CertificateService.issueCertificate()`.

### 3. Retrieve Certificates history (Admin Only)
- **Path**: `GET /api/certificates/history`
- **Security**: Requires JWT with `ROLE_ADMIN`.

### 4. Retrieve Certificates by Employee
- **Path**: `GET /api/certificates/employee/{employeeId}`
- **Security**: Requires authenticated token.

### 5. Download Certificate PDF
- **Path**: `GET /api/certificates/{id}/download`
- **Security**: Requires authenticated token.
- **Response**: File attachment stream (`MediaType.APPLICATION_PDF`). Uses **OpenPDF** to draw layouts and dynamic names fetched from `auth-service` and `course-service` via Feign.

---

## 🛠️ Testing Swagger UI
Test endpoints interactively by visiting:
`http://localhost:8084/swagger-ui.html`

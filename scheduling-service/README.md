# Scheduling Service

Manages the schedules of course sessions. Communicates with `course-service` via Feign to verify the course existence and status prior to scheduling classes.

---

## ⚙️ Configuration Details
- **Port**: `8083`
- **Database**: MySQL `scheduling_db`
- **Database Table**: `training_schedule`

---

## 🔑 REST API Endpoints

### 1. Retrieve All Schedules
- **Path**: `GET /api/schedules`
- **Security**: Requires authenticated token.

### 2. Retrieve Schedules by Course
- **Path**: `GET /api/schedules/course/{courseId}`
- **Security**: Requires authenticated token.

### 3. Create Schedule (Admin Only)
- **Path**: `POST /api/schedules`
- **Security**: Requires JWT with `ROLE_ADMIN`.
- **Logic**: Calls `CourseClient` to verify the course status. If `course-service` is down, the Resilience4j Circuit Breaker logs a warning and proceeds with scheduling as a fallback.
- **Payload**:
  ```json
  {
    "courseId": 1,
    "trainingDate": "2026-08-15",
    "startTime": "09:00:00",
    "endTime": "12:00:00",
    "trainer": "Dr. Sarah Jenkins",
    "trainingMode": "ONLINE", // or 'OFFLINE'
    "meetingLinkOrVenue": "https://meet.google.com/abc-defg-hij"
  }
  ```

### 4. Update Schedule (Admin Only)
- **Path**: `PUT /api/schedules/{id}`
- **Security**: Requires JWT with `ROLE_ADMIN`.

### 5. Delete Schedule (Admin Only)
- **Path**: `DELETE /api/schedules/{id}`
- **Security**: Requires JWT with `ROLE_ADMIN`.

---

## 🛠️ Testing Swagger UI
Test endpoints interactively by visiting:
`http://localhost:8083/swagger-ui.html`

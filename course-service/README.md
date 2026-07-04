# Course Service

Manages the core training catalog, metadata, status, and course details. Exposes read-only views to employees and secure CRUD administrative APIs to administrators.

---

## ⚙️ Configuration Details
- **Port**: `8082`
- **Database**: MySQL `course_db`
- **Database Table**: `course`

---

## 🔑 REST API Endpoints

### 1. Retrieve Course Catalog
- **Path**: `GET /api/courses`
- **Query Params**:
  - `activeOnly` (boolean, optional, default = `false`): If true, returns active courses only.
- **Security**: Requires authenticated token.

### 2. Search Courses
- **Path**: `GET /api/courses/search`
- **Query Params**:
  - `query` (string, required): Matches course titles and categories.

### 3. Add Course (Admin Only)
- **Path**: `POST /api/courses`
- **Security**: Requires JWT with `ROLE_ADMIN`.
- **Payload**:
  ```json
  {
    "courseTitle": "Spring Boot Microservices",
    "category": "Technology",
    "description": "Learn to design cloud-native systems.",
    "trainerName": "Dr. Sarah Jenkins",
    "duration": "14 hours",
    "difficultyLevel": "INTERMEDIATE",
    "status": "ACTIVE",
    "maxParticipants": 25
  }
  ```

### 4. Update Course (Admin Only)
- **Path**: `PUT /api/courses/{id}`
- **Security**: Requires JWT with `ROLE_ADMIN`.

### 5. Delete Course (Admin Only)
- **Path**: `DELETE /api/courses/{id}`
- **Security**: Requires JWT with `ROLE_ADMIN`.

### 6. Toggle Course Status (Admin Only)
- **Path**: `PATCH /api/courses/{id}/status`
- **Query Params**:
  - `status` (string, required): `ACTIVE` or `INACTIVE`.
- **Security**: Requires JWT with `ROLE_ADMIN`.

---

## 🛠️ Testing Swagger UI
Test endpoints interactively by visiting:
`http://localhost:8082/swagger-ui.html`

# Dashboard Service

An aggregation microservice that provides statistics for the administrator control panels. Calls course and certification services using Feign clients to build a real-time summary DTO.

---

## ⚙️ Configuration Details
- **Port**: `8085`
- **Database**: None (Stateless service)

---

## 🔑 REST API Endpoints

### 1. Retrieve Dashboard Analytics Metrics (Admin Only)
- **Path**: `GET /api/dashboard/metrics`
- **Security**: Requires JWT with `ROLE_ADMIN`.
- **Response** (`200 OK`):
  ```json
  {
    "totalCourses": 12,
    "activeCourses": 10,
    "totalEnrollments": 45,
    "certificatesIssued": 18,
    "enrollmentsByStatus": {
      "ENROLLED": 15,
      "IN_PROGRESS": 12,
      "COMPLETED": 18,
      "NOT_COMPLETED": 0
    }
  }
  ```
- **Resilience**: The Feign aggregator calls are wrapped in a Resilience4j Circuit Breaker. If any downstream services are down, the service gracefully falls back to empty statistics rather than failing.

---

## 🛠️ Testing Swagger UI
Test endpoints interactively by visiting:
`http://localhost:8085/swagger-ui.html`

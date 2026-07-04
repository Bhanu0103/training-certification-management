# API Gateway

The reverse proxy server for the Training and Certification Management System built using Spring Cloud Gateway MVC. Acts as the single entrance gateway for API requests, routing them to the correct microservice.

---

## ⚙️ Configuration Details
- **Port**: `8080`
- **CORS Policies**: Automatically enabled for local React frontend clients (allowing all standard origins, headers, and methods).

---

## 🗺️ Route Forwarding Table

| Path Pattern | Target Microservice | Port |
| :--- | :--- | :--- |
| `/api/auth/**` | `auth-service` | `8081` |
| `/api/courses/**` | `course-service` | `8082` |
| `/api/schedules/**` | `scheduling-service` | `8083` |
| `/api/enrollments/**` | `certification-service` | `8084` |
| `/api/certificates/**` | `certification-service` | `8084` |
| `/api/dashboard/**` | `dashboard-service` | `8085` |

---

## 🛡️ CORS Configurations
A global CORS Filter Bean is declared in `GatewayConfig` enabling frontend clients running on different origins (e.g. `http://localhost:5173`) to make REST calls safely without browser security conflicts.

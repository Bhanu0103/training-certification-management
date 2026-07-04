# Training & Certification Management System

A production-ready, highly decoupled microservices architecture designed to manage employee training courses, class scheduling, registrations, progress tracking, and digital certificate issuance.

---

## 🚀 System Architecture Overview

The system consists of independent Spring Boot microservices registered with a Netflix Eureka Server, routing statelessly through an API Gateway. The React frontend interacts with the microservices via the gateway.

```
                  ┌───────────────────────────────┐
                  │   Vite React (Port 5173)      │
                  └───────────────┬───────────────┘
                                  │ (REST / JSON)
                                  ▼
                  ┌───────────────────────────────┐
                  │    API Gateway (Port 8080)    │
                  └───────────────┬───────────────┘
                                  │ (Routing)
         ┌────────────┬───────────┼────────────┬────────────┐
         ▼            ▼           ▼            ▼            ▼
   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
   │   Auth   │ │  Course  │ │ Schedule │ │  Cert    │ │Dashboard │
   │ Service  │ │  Service  │ │ Service  │ │ Service  │ │ Service  │
   │ (Port    │ │ (Port    │ │ (Port    │ │ (Port    │ │ (Port    │
   │  8081)   │ │  8082)   │ │  8083)   │ │  8084)   │ │  8085)   │
   └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘ └──────────┘
        │            │            │            │
        ▼            ▼            ▼            ▼
    [auth_db]   [course_db] [scheduling_db] [certification_db]
```

---

## 🛠️ Port Mappings & Services

| Service Name | Port | Database Schema | Description |
| :--- | :--- | :--- | :--- |
| **Eureka Server** | `8761` | - | Registration & discovery server. |
| **Config Server** | `8888` | - | Centralized service configurations. |
| **API Gateway** | `8080` | - | Reverse proxy routing and global CORS filters. |
| **Auth Service** | `8081` | `auth_db` | Authentication (BCrypt + JWT), user profiles. |
| **Course Service** | `8082` | `course_db` | Course metadata and Admin catalog CRUD. |
| **Scheduling Service**| `8083`| `scheduling_db` | Manages class dates, links, and trainers. |
| **Certification Service**| `8084`| `certification_db` | Handles enrollments, grading, and PDF certificates. |
| **Dashboard Service** | `8085`| - | Aggregates summary analytics for admins. |
| **React Frontend** | `5173` | - | Material UI dashboard for Employees & Admins. |

---

## 📋 Prerequisites

Ensure you have the following installed and running locally:
1. **Java Development Kit (JDK) 17**
2. **Maven 3.8+** (or use the included wrapper `./mvnw`)
3. **Node.js 18+ & NPM**
4. **MySQL Database Server**
   - Username: `codebase`
   - Password: `admin@123`
   - Create schemas: `auth_db`, `course_db`, `scheduling_db`, `certification_db` (or let Hibernate auto-create them on boot).
5. **Apache Kafka** (running on port `9092` for notifications)
6. **Zipkin Distributed Tracing** (running on port `9411` for observability)

---

## 🚦 How to Build and Run

### 1. Build Microservices
Build all Java microservices at once from the root directory:
```bash
./mvnw clean package -DskipTests
```

### 2. Start Services (In Order)
Launch the services sequentially, waiting ~10 seconds for each to register:
```bash
# 1. Start Service Registry
java -jar eureka-server/target/eureka-server-0.0.1-SNAPSHOT.jar

# 2. Start Config Server
java -jar config-server/target/config-server-0.0.1-SNAPSHOT.jar

# 3. Start API Gateway
java -jar api-gateway/target/api-gateway-0.0.1-SNAPSHOT.jar

# 4. Start Core Application Services
java -jar auth-service/target/auth-service-0.0.1-SNAPSHOT.jar
java -jar course-service/target/course-service-0.0.1-SNAPSHOT.jar
java -jar scheduling-service/target/scheduling-service-0.0.1-SNAPSHOT.jar
java -jar certification-service/target/certification-service-0.0.1-SNAPSHOT.jar
java -jar dashboard-service/target/dashboard-service-0.0.1-SNAPSHOT.jar
```

### 3. Launch Frontend
```bash
cd frontend
npm install
npm run dev
```
Visit `http://localhost:5173` to test the application!

---

## 🛡️ Core Feature Highlights

1. **Stateless JWT Authorization**: JWT generated in `auth-service` contains the user's role and database ID. Verified statelessly in other services without querying database sources.
2. **Dynamic Capacity Verification**: In `certification-service`, course capacity is queried via Feign prior to enrollment. Over-capacity and duplicate registrations are rejected.
3. **Automated PDF Certificates**: When enrollment status transitions to `COMPLETED`, the system generates an OpenPDF landscape credential with a golden border and a unique identifier.
4. **Fault Tolerance**: Direct HTTP inter-service Feign calls are protected by **Resilience4j Circuit Breakers** with graceful fallback responses.
5. **Swagger Interactive Testing**: Each microservice hosts independent Swagger UI documentation at `http://localhost:<service-port>/swagger-ui.html`.

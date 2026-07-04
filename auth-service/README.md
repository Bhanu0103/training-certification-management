# Auth Service

The Identity & Access Management service for the Training and Certification Management System. Handles employee user registration, BCrypt password hashing, authentication, and JWT issuance.

---

## ⚙️ Configuration Details
- **Port**: `8081`
- **Database**: MySQL `auth_db`
- **Database Table**: `employee`

---

## 🔑 REST API Endpoints

### 1. Register Employee
- **Path**: `POST /api/auth/register`
- **Payload**:
  ```json
  {
    "name": "John Doe",
    "email": "john.doe@company.com",
    "password": "securepassword123",
    "department": "Engineering",
    "role": "ROLE_EMPLOYEE" // or 'ROLE_ADMIN'
  }
  ```
- **Response** (`201 Created`):
  ```json
  {
    "employeeId": 1,
    "name": "John Doe",
    "email": "john.doe@company.com",
    "department": "Engineering",
    "role": "ROLE_EMPLOYEE"
  }
  ```

### 2. Login User
- **Path**: `POST /api/auth/login`
- **Payload**:
  ```json
  {
    "email": "john.doe@company.com",
    "password": "securepassword123"
  }
  ```
- **Response** (`200 OK`):
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiJ9.ey...",
    "employeeId": 1,
    "name": "John Doe",
    "email": "john.doe@company.com",
    "role": "ROLE_EMPLOYEE"
  }
  ```

### 3. Get Employee profile by ID (Internal Feign)
- **Path**: `GET /api/auth/{id}`
- **Security**: Requires authenticated token.

### 4. Get Employee profile by Email (Internal Feign)
- **Path**: `GET /api/auth/email/{email}`
- **Security**: Requires authenticated token.

---

## 🛠️ Testing Swagger UI
Test endpoints interactively by visiting:
`http://localhost:8081/swagger-ui.html`

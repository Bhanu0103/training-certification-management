# Training Hub - React Frontend

A modern, premium training and certification dashboard interface built with **Vite, React, React Router, Axios, and Material UI**.

---

## ⚙️ Project Tech Stack
- **Build Tool**: Vite
- **UI Styling**: Material UI (MUI v5)
- **Routing**: React Router DOM v6
- **API Request Client**: Axios
- **Font**: Outfit & Inter (Google Fonts)

---

## 🚦 Getting Started

### 1. Install Dependencies
Make sure you are in the `frontend` directory:
```bash
npm install
```

### 2. Run in Development Mode
Start the local development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for Production
Create the optimized production build:
```bash
npm run build
```

---

## 🔑 Authentication & Token Management

1. **State Persistence**: On successful login, the application caches the JWT Bearer token and user details (employeeId, name, email, role) inside the browser's `localStorage`.
2. **Axios client interceptor** (`src/api.js`): Intercepts all outgoing REST calls to port `8080` (API Gateway) and automatically injects the `Authorization: Bearer <token>` header if present.
3. **Route Guards** (`src/components/ProtectedRoute.jsx`): Wraps restricted route sections, verifying that the user is logged in and has the necessary permissions (`ROLE_ADMIN` or `ROLE_EMPLOYEE`) before rendering views.

---

## 🗺️ View Layout Overview

### 1. Employee Portal
- **My Dashboard** (`/employee`): Overall completion progress meters, certificates earned counts, and PDF certificate download buttons.
- **Browse Courses** (`/employee/browse`): List active training classes, expand schedule calendar details, and register for programs.

### 2. Admin Portal
- **Admin Dashboard** (`/admin`): High-level system statistics (Active Courses, Registrations, Completion rates) and enrollment breakdown progress bars.
- **Course Catalog** (`/admin/courses`): Complete catalog forms to add, update, delete, and toggle ACTIVE/INACTIVE course states.
- **Grading Center** (`/admin/enrollments`): Lists employee course registrations and updates progress status. Setting a status to `COMPLETED` auto-issues a digital certificate.

-- Training & Certification Management System
-- MySQL Database Schema DDL

-- ==========================================
-- 1. AUTH SERVICE DATABASE (auth_db)
-- ==========================================
CREATE DATABASE IF NOT EXISTS auth_db;
USE auth_db;

CREATE TABLE IF NOT EXISTS employee (
    employee_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    department VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'ROLE_EMPLOYEE', -- 'ROLE_ADMIN', 'ROLE_EMPLOYEE'
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================
-- 2. COURSE SERVICE DATABASE (course_db)
-- ==========================================
CREATE DATABASE IF NOT EXISTS course_db;
USE course_db;

CREATE TABLE IF NOT EXISTS course (
    course_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_title VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    description TEXT,
    trainer_name VARCHAR(255),
    duration VARCHAR(100),
    difficulty_level VARCHAR(50), -- 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE', -- 'ACTIVE', 'INACTIVE'
    max_participants INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================
-- 3. SCHEDULING SERVICE DATABASE (scheduling_db)
-- ==========================================
CREATE DATABASE IF NOT EXISTS scheduling_db;
USE scheduling_db;

CREATE TABLE IF NOT EXISTS training_schedule (
    schedule_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_id BIGINT NOT NULL, -- Logical reference to course_db.course.course_id
    training_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    trainer VARCHAR(255) NOT NULL,
    training_mode VARCHAR(50) NOT NULL, -- 'ONLINE', 'OFFLINE'
    meeting_link_or_venue VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================
-- 4. CERTIFICATION SERVICE DATABASE (certification_db)
-- ==========================================
CREATE DATABASE IF NOT EXISTS certification_db;
USE certification_db;

CREATE TABLE IF NOT EXISTS enrollment (
    enrollment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employee_id BIGINT NOT NULL, -- Logical reference to auth_db.employee.employee_id
    course_id BIGINT NOT NULL, -- Logical reference to course_db.course.course_id
    enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completion_status VARCHAR(50) NOT NULL DEFAULT 'ENROLLED', -- 'ENROLLED', 'IN_PROGRESS', 'COMPLETED', 'NOT_COMPLETED'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_employee_course UNIQUE (employee_id, course_id)
);

CREATE TABLE IF NOT EXISTS certificate (
    certificate_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employee_id BIGINT NOT NULL, -- Logical reference to auth_db.employee.employee_id
    course_id BIGINT NOT NULL, -- Logical reference to course_db.course.course_id
    issue_date DATE NOT NULL,
    certificate_number VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

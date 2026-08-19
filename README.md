# Student Attendance Management System

A full-stack application for managing student attendance with day-wise tracking and update functionality.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL (Docker)
- **Frontend:** React, Vite

## Project Structure

```
demo_project/
├── docker-compose.yml    # PostgreSQL database
├── init.sql              # Database schema & seed data
├── back/                 # Express.js backend
│   ├── index.js
│   ├── db.js
│   ├── routes/
│   │   ├── students.js
│   │   └── attendance.js
│   ├── package.json
│   └── .env
└── front/                # Vite React frontend
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    └── .env
```

## Prerequisites

- Node.js (v18 or higher)
- Docker & Docker Compose

## Setup Instructions

### 1. Start PostgreSQL Database

```bash
cd demo_project
docker-compose up -d
```

### 2. Start Backend Server

```bash
cd back
npm install
npm run dev
```

The backend will run on http://localhost:3001

### 3. Start Frontend Server

```bash
cd front
npm install
npm run dev
```

The frontend will run on http://localhost:5173

## API Endpoints

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get single student

### Attendance
- `GET /api/attendance` - Get all attendance dates
- `GET /api/attendance/:date` - Get attendance for a specific date
- `POST /api/attendance` - Mark/Update attendance for a date
- `PUT /api/attendance/:id` - Update single attendance record
- `DELETE /api/attendance/:date` - Delete attendance for a date

## Pre-filled Students

The database comes pre-loaded with 15 students:
- STU001 - Aarav Sharma
- STU002 - Vivaan Patel
- STU003 - Aditya Kumar
- ... and more

## Features

- Mark attendance for any day
- Update existing attendance records
- Delete attendance for a specific date
- Date picker with quick select dropdown
- Visual indicators for dates with existing attendance
- Responsive and modern UI

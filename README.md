![ClearPath Banner](screenshots/clearpath-banner.png)
# ClearPath – Intelligent Academic Analytics & Backlog Recovery Platform

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

### Turning Academic Challenges into Actionable Recovery Plans.

A full-stack academic analytics platform designed to help students monitor their academic performance, identify academic risks, manage backlogs, and make informed decisions through data-driven insights.

---


## Overview


**ClearPath** is an academic performance monitoring and backlog recovery platform that helps students understand their academic progress and take steps toward improvement.

Students often struggle to track their academic performance across multiple semesters, identify weak subjects, and understand how backlogs affect their overall academic standing.

ClearPath addresses these challenges by providing a centralized platform where students can manage their academic records, analyze performance trends, assess academic risk levels, and receive structured study recommendations.

The platform combines a **Spring Boot REST API backend** with a **React frontend** to provide an organized and interactive academic management experience.

## 🌐 Live Demo

- **Frontend:** https://clearpath-jvh6.onrender.com
- **Backend API (Swagger):** https://clearpath-backend-8i5n.onrender.com/swagger-ui/index.html

The application is deployed using Render, with Neon PostgreSQL as the production database.

## Application Screenshots

### Dashboard

The ClearPath dashboard provides a centralized overview of academic performance, backlog status, academic risk, and recommended study plans.

![ClearPath Dashboard](screenshots/dashboard.png)

### Login Page

Secure login interface for authenticated access to the ClearPath platform.

![ClearPath Login](screenshots/login.png)

### Academic Analytics

ClearPath provides visual insights into academic performance, semester progress, and academic risk indicators.

**Academic Performance Analytics**

![Academic Performance Analytics](screenshots/analytics.png)

**Academic Risk Analysis**

![Academic Risk Analysis](screenshots/analytics-risk.png)

### Backlog Management

The backlog management module helps students monitor pending and cleared subjects and track their academic recovery progress.

![Backlog Management](screenshots/backlogs.png)

### Academic Information

The academic information module allows students to maintain their academic profile, semester details, and backlog information through a structured setup process.

![Academic Information](screenshots/academics-info.png)

## Key Features

### 1. Secure Authentication

- User registration and login.
- JWT-based authentication.
- Password encryption using BCrypt.
- Role-based access control.

### 2. Academic Profile Management

- Maintain academic information.
- Track semester-wise performance.
- Manage CGPA and SGPA records.
- Record subject marks and examination attempts.
- Track active and cleared backlogs.

### 3. Academic Performance Analytics

- Analyze overall academic performance.
- Monitor CGPA and semester progress.
- Identify weak subjects.
- View academic performance summaries.

### 4. Academic Risk Assessment

- Evaluate academic performance using defined risk rules.
- Identify students who may require academic attention.
- Classify academic risk levels.
- Calculate a performance-based pass probability estimate.

### 5. Backlog Management

- Track active backlogs.
- Monitor cleared and pending subjects.
- Maintain examination attempt records.
- Monitor backlog recovery progress.

### 6. Personalized Study Recommendations

- Identify subjects requiring additional attention.
- Generate structured study plans.
- Provide recommendations based on academic performance.
- Help students prioritize pending subjects.

## Technology Stack

| Layer                | Technologies                 |
| -------------------- | ---------------------------- |
| Frontend             | React.js, Vite               |
| Styling              | Tailwind CSS                 |
| Routing              | React Router                 |
| API Communication    | Axios                        |
| Data Visualization   | Recharts                     |
| Backend              | Java, Spring Boot            |
| Backend Architecture | Spring MVC, REST APIs        |
| Security             | Spring Security, JWT, BCrypt |
| ORM                  | Spring Data JPA, Hibernate   |
| Database             | PostgreSQL                   |
| API Documentation    | Swagger / OpenAPI            |
| Build Tool           | Maven                        |
| API Testing          | Postman                      |
| Version Control      | Git, GitHub                  |

## System Architecture

ClearPath follows a client-server architecture.

```mermaid
flowchart TD
    A[Student] --> B[React Frontend]
    B --> C[Axios API Requests]
    C --> D[Spring Boot REST API]
    D --> E[Spring Security and JWT]
    E --> F[Business Logic and Services]
    F --> G[Spring Data JPA / Hibernate]
    G --> H[(PostgreSQL Database)]
    H --> G
    G --> F
    F --> D
    D --> B
    B --> I[Academic Dashboard and Analytics]
```

### Application Flow

1. Students register or log in to the platform.
2. The backend authenticates users and generates JWT tokens.
3. Students enter and manage their academic information.
4. The backend processes academic records and performs calculations.
5. Academic analytics and risk assessments are generated.
6. The frontend displays the results through dashboards and visualizations.

## Project Structure

```text
ClearPath/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/clearpath/
│   │       │       ├── controller/
│   │       │       ├── service/
│   │       │       ├── repository/
│   │       │       ├── entity/
│   │       │       ├── dto/
│   │       │       ├── security/
│   │       │       └── exception/
│   │       └── resources/
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

*Note: The directory tree illustrates the intended organization. Adjust folder names if your actual repository differs.*

## Academic Risk Assessment

ClearPath uses rule-based academic calculations to evaluate student performance.

The platform considers factors such as:

- CGPA.
- Active backlogs.
- Overall pass percentage.
- Subject-wise academic performance.

The academic risk classification uses defined conditions to identify students who may need additional attention.

The platform also calculates an estimated pass probability using weighted academic indicators.

**Note:** These are application-defined estimates and indicators, not guaranteed examination outcomes or machine-learning predictions.

## Getting Started

Follow these steps to run ClearPath locally.

### Prerequisites

Make sure you have installed:

- Java JDK.
- Maven (or use the included Maven Wrapper).
- Node.js and npm.
- PostgreSQL.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/Sanika36/ClearPath.git
```

```bash
cd ClearPath
```

### 2. Configure the Database

Create a PostgreSQL database for ClearPath.

```sql
CREATE DATABASE clearpath_db;
```

Configure your database connection and credentials in the backend application configuration.

Make sure the database settings and JWT configuration match your local environment.

**Important:** Never commit database passwords, JWT secrets, or other sensitive credentials to GitHub.

### 3. Run the Backend

Navigate to the backend directory.

```bash
cd backend
```

#### Environment Variables

Configure the following environment variables before running the backend:

| Variable | Description |
|---|---|
| `DB_URL` | PostgreSQL JDBC connection URL |
| `DB_USERNAME` | PostgreSQL username |
| `DB_PASSWORD` | PostgreSQL password |
| `JWT_SECRET` | Base64-encoded secret key used for JWT authentication |

For local development, the database URL should point to your local `clearpath_db` database.

**Note:** Never commit actual database passwords or JWT secrets to GitHub.

On Windows:

```bash
mvnw.cmd spring-boot:run
```

On macOS/Linux:

```bash
./mvnw spring-boot:run
```

The backend should start on:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open another terminal and navigate to the frontend directory.

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend should be accessible at:

```text
http://localhost:5173
```

### 5. Access the Application

Open your browser and visit:

```text
http://localhost:5173
```

Register an account and explore the academic dashboard.

## API Documentation

The backend exposes RESTful APIs for authentication, academic profile management, analytics, and backlog management.

Swagger / OpenAPI is used for API documentation and exploration.

When the backend is running, access the Swagger UI at the configured documentation endpoint.

## Security Implementation

Security is an important part of ClearPath.

- **JWT Authentication:** Secures authenticated API requests.
- **Spring Security:** Handles authentication and authorization.
- **BCrypt:** Protects stored passwords through hashing.
- **Role-Based Authorization:** Supports STUDENT and ADMIN roles.
- **Protected Endpoints:** Restricts access to authorized users.

## Future Improvements

Potential improvements for future versions include:

- Advanced academic performance forecasting.
- More detailed semester-wise analytics.
- Improved study-plan customization.
- Academic progress notifications.
- Exportable academic performance reports.

## Learning Outcomes

Building ClearPath provided practical experience in:

- Developing RESTful APIs using Spring Boot.
- Implementing authentication and authorization using Spring Security and JWT.
- Working with PostgreSQL and Spring Data JPA.
- Connecting a React frontend with a Java backend.
- Managing academic data and implementing business logic.
- Testing APIs using Postman and Swagger.
- Structuring a full-stack application.

## Author

**Sanika Naringe**

Computer Science and Engineering

GitHub: [@Sanika36](https://github.com/Sanika36)

---

<p align="center">
  <b>ClearPath – Track Your Progress. Identify Your Challenges. Build Your Academic Future.</b>
</p>

<p align="center">
  If you find this project interesting, consider giving it a ⭐ on GitHub!
</p>

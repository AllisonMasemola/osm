# OSM – User Management and Document Processing System

## About the Project

OSM is a full-stack web application developed to demonstrate the integration of a Laravel REST API with a modern Next.js frontend. The application provides user management functionality, document uploads, and automated text extraction using Optical Character Recognition (OCR).

The primary objective of the project is to demonstrate how independently developed frontend and backend applications can communicate through RESTful APIs while sharing and managing persistent data through a relational database.

The application allows users to create and manage user records, upload supporting documents, extract readable text from uploaded files, and retrieve previously stored records through an interactive interface.

The system is containerised using Docker and Docker Compose, making it possible to run the frontend, backend API, and database together in a consistent development environment.

## Key Features

### 1. User Management

The application implements a RESTful user management API using Laravel.

Users can:
- Create new user records.
- Retrieve a list of registered users.
- Retrieve individual user records.
- Update existing user information.
- Delete user records.

The API uses Laravel controllers, Eloquent ORM, and Form Request validation to process incoming requests and interact with the database.

User information includes:
- Full name.
- Email address.
- Account creation date.

### 2. Document Upload Management

The application provides functionality for uploading documents associated with user records.

Users can submit a form containing personal information and an optional supporting document.

The document upload functionality includes:
- Uploading documents through the Next.js interface.
- Sending files to the Laravel backend using multipart/form-data.
- Validating uploaded files before processing.
- Supporting PDF and common image formats.
- Storing uploaded documents using Laravel's public filesystem disk.
- Persisting document paths and associated information in MySQL.
- Retrieving previously uploaded document records.

The backend applies file validation rules, including a maximum upload size of 10 MB.

### 3. Optical Character Recognition (OCR)

One of the main features of the application is its integration with Tesseract.js for Optical Character Recognition.

OCR allows the application to attempt to extract machine-readable text from uploaded image documents without requiring users to manually type all the information contained in those documents.

The OCR implementation runs on the frontend using Tesseract.js.

The processing workflow is as follows:

1. A user selects a document through the upload form.
2. The frontend passes the selected file to the reusable OCR component.
3. Tesseract.js processes the selected file using English language recognition.
4. Extracted text is returned to the parent component.
5. The extracted information is displayed in the interface for review.
6. The application attempts to populate the name field using the extracted text.
7. The extracted text is submitted to the Laravel API alongside the user information and uploaded document.
8. Laravel stores the information in the database.

This approach demonstrates how OCR technology can reduce manual data entry and provide a foundation for automated document processing workflows.

### 4. User Records and Data Retrieval

The application provides a dedicated interface for retrieving and displaying previously submitted records.

The records page communicates with the Laravel API and displays information retrieved from the MySQL database.

The interface includes:
- User record identification.
- Full name.
- Date of birth.
- Calculated age.
- Uploaded document information.
- OCR-extracted text.
- Record creation date.

Additional functionality includes loading indicators, error handling, empty states, and the ability to refresh the displayed records.

### 5. RESTful API Integration

The frontend and backend are maintained as separate applications and communicate through HTTP requests.

The Laravel backend exposes RESTful endpoints that are consumed by the Next.js frontend.

Axios and reusable React hooks are used to manage API requests, form submissions, loading states, and error handling.

The backend provides structured JSON responses containing:
- Request success status.
- Response data.
- Informational messages.
- Validation errors where applicable.

### 6. API and Database Health Monitoring

The application includes a backend health-check endpoint that verifies whether the Laravel API is operational and whether it can establish a connection to the MySQL database.

This provides a simple way to verify backend availability and database connectivity during development.

### 7. Docker Containerisation

The application uses Docker and Docker Compose to orchestrate its development environment.

The application consists of three primary services:

- **Laravel API:** Handles business logic, API requests, validation, file uploads, and database operations.
- **Next.js Frontend:** Provides the user interface and handles frontend interactions and OCR processing.
- **MySQL Database:** Stores user records, uploaded document metadata, and extracted text.

Docker Compose coordinates the services, configures their networking, manages persistent volumes, and ensures that the backend waits for the database to become available.

## Technology Stack

| Category | Technology |
|---|---|
| Backend Framework | Laravel 12 |
| Programming Language | PHP 8.4+ |
| Frontend Framework | Next.js 16 |
| Frontend Library | React 19 |
| Programming Language | TypeScript |
| Styling | Tailwind CSS 4 |
| UI Components | Flowbite |
| HTTP Client | Axios |
| Backend ORM | Laravel Eloquent ORM |
| Database | MySQL 8 |
| OCR Engine | Tesseract.js 7 |
| Backend API | RESTful JSON API |
| Frontend Server | Node.js and Express.js |
| Containerisation | Docker |
| Container Orchestration | Docker Compose |
| Version Control | Git and GitHub |

## Application Architecture

The application follows a decoupled frontend and backend architecture.

The Next.js frontend is responsible for rendering the user interface, collecting user input, handling document selection, performing OCR processing, and communicating with the backend.

The Laravel application acts as the API layer. It handles incoming requests, validates submitted information, processes file uploads, interacts with the database, and returns JSON responses.

MySQL provides persistent storage for application records.

### Request and Data Processing Flow

1. The user interacts with the Next.js application.
2. The frontend collects the required information and optional document.
3. Tesseract.js attempts to extract text from the selected document.
4. Axios sends the information to the Laravel REST API.
5. Laravel validates the incoming request.
6. Uploaded files are stored using Laravel's filesystem.
7. Eloquent ORM persists the records in MySQL.
8. Laravel returns a JSON response to the frontend.
9. The frontend updates the interface based on the response.

## Project Structure

```text
osm/
│
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/
│   │   │       ├── HealthController.php
│   │   │       ├── UserController.php
│   │   │       └── UserUploadController.php
│   │   │
│   │   └── Requests/
│   │
│   └── Models/
│       └── UserUpload.php
│
├── database/
│   ├── migrations/
│   ├── factories/
│   └── seeders/
│
├── routes/
│   ├── api.php
│   └── web.php
│
├── frontend/
│   ├── app/
│   │   ├── Components/
│   │   │   ├── upload/
│   │   │   └── view-uploads/
│   │   │
│   │   ├── addons/
│   │   │   └── tesseract.tsx
│   │   │
│   │   └── types/
│   │
│   ├── lib/
│   │   └── hooks/
│   │
│   ├── Dockerfile
│   └── package.json
│
├── docker/
│   └── entrypoint.sh
│
├── Dockerfile
├── docker-compose.yml
├── composer.json
└── README.md
```

## Getting Started

### Prerequisites

Before running the application, ensure that you have installed:

- Docker.
- Docker Compose.
- Git.

### 1. Clone the Repository

```bash
git clone -b development https://github.com/AllisonMasemola/osm.git
```

### 2. Navigate to the Project Directory

```bash
cd osm
```

### 3. Configure Environment Variables

Create your Laravel environment configuration file:

```bash
cp .env.example .env
```

Ensure the database configuration is compatible with the Docker Compose configuration.

### 4. Build and Start the Application

Run:

```bash
docker compose up --build
```

Docker Compose will build and start the Laravel backend, Next.js frontend, and MySQL database.

### 5. Access the Application

Once all services have started successfully, access the application through the following URLs:

| Service | URL |
|---|---|
| Next.js Frontend | http://localhost:3000 |
| Laravel API | http://localhost:8080 |
| API Health Check | http://localhost:8080/api/health |

### 6. Stop the Application

To stop the running containers:

```bash
docker compose down
```

To stop the containers and remove their associated Docker volumes:

```bash
docker compose down -v
```

**Warning:** Removing volumes will also delete persistent database data.

## API Endpoints

The Laravel backend exposes the following API endpoints.

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks API availability and database connectivity. |

### User Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Retrieve all users. |
| POST | `/api/users` | Create a user. |
| GET | `/api/users/{id}` | Retrieve an individual user. |
| PUT/PATCH | `/api/users/{id}` | Update a user. |
| DELETE | `/api/users/{id}` | Delete a user. |

### Document and User Upload Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/upload` | Retrieve uploaded user records. |
| POST | `/api/upload` | Create a record and upload an optional document. |
| GET | `/api/upload/{id}` | Retrieve an individual upload record. |
| PUT/PATCH | `/api/upload/{id}` | Update an upload record. |
| DELETE | `/api/upload/{id}` | Delete an upload record. |

## Screenshots

Screenshots of the application can be added here to demonstrate the main features.

### Application Homepage

![Application Homepage](./screenshots/1.png)

### User Upload Interface

![User Upload Interface](./screenshots/2.png)

### Uploaded User Records

![Uploaded User Records](./screenshots/3.png)

### Frontend API Health Check

![Frontend Health Check](./screenshots/4.png)

### Backend API Health Check

![Backend Health Check](./screenshots/5.png)

## Development Objectives

This project demonstrates practical experience in:

- Building RESTful APIs with Laravel.
- Developing frontend applications using Next.js, React, and TypeScript.
- Implementing frontend and backend communication.
- Managing relational databases using MySQL and Eloquent ORM.
- Implementing server-side request validation.
- Handling multipart file uploads.
- Integrating OCR technology into a web application.
- Managing application state and asynchronous API requests.
- Implementing error handling and loading states.
- Containerising applications using Docker.
- Orchestrating multi-service environments using Docker Compose.

## Future Improvements

Potential enhancements to the application include:

- Improving OCR accuracy and supporting additional languages.
- Introducing more sophisticated document parsing and structured data extraction.
- Adding document previews and download functionality.
- Implementing authentication and role-based access control.
- Adding pagination, filtering, and search functionality.
- Improving document storage and file management.
- Introducing automated backend and frontend tests.
- Adding CI/CD pipelines for automated testing and deployment.

## Conclusion

OSM demonstrates the integration of modern frontend and backend technologies to create a functional web-based user management and document processing application.

By combining Laravel, Next.js, MySQL, and Tesseract.js, the project explores how RESTful APIs, document management, and OCR technology can work together to streamline information capture and data management.

The Docker-based development environment further demonstrates the ability to package and orchestrate multiple application services into a consistent and reproducible development workflow.
## About This Project

## Docker Quick Start

This project ships with Docker Compose for a Laravel API, Next.js UI, and MySQL.

Start the full stack:

```bash
  git clone https://github.com/AllisonMasemola/osm/tree/development
```
```bash
  cd into cloned repo
```

```bash
  docker compose up --build
```

Open the app and API:

- UI: http://localhost:3000
- API: http://localhost:8000

Stop containers:

```bash
  docker compose down
```
## Technologies Used
### Backend
- Laravel 12
- MySQL Database
### Frontend
- Next.js 13
- Tailwind CSS
- TypeScript
- Express.js
### Dev Tools
- Docker
- Docker Compose
- Git

## Project Structure

```
├── orm/                # Top level project folder
    ├── app/            # Laravel backend
    ├── database/       # Laravel database migrations and seeds
    ├── frontend/                 # Next.js UI
    ├── docker-compose.yml  # Docker Compose configuration
    ├── README.md           # Project documentation
```

## Roadmap To Project Development

### Initial Setup and Configuration
- I created a new laravel project by running the following command ``` 
composer create-project laravel/laravel project-name```.
- Installed Next.js with TypeScript by running the following command ```npx create-next-app@latest --typescript```.
    - I nested the next.js project inside the frontend folder on the top
      level root folder,
      so I could separate the backend and frontend code.
- I then installed Express.js and Tailwind CSS after confirming that the
  Next.js app was installed properly.
- I created a server.js file in the root ``(/frontend/sever.js)`` of the project to
  set up the Express.js server and handle API requests.
- I then created an .env file in the root of the project to store environment variables for the database connection and other configurations.
- Created the api file so that it could establish a connection layer for communication between the frontend and backend.
- Created a ``useApi.ts`` hook in the frontend to handle API requests from the Next.js UI to the Laravel API.
- Created 2 test files ``./frontend/app/example/`` to test
  ```GET``` and ```POST``` request to the Laravel API to ensure that the
  connection
  between the frontend and backend was working properly.
- Configured the ``CORS (./config/cors.php)`` settings in the Laravel API to allow requests from the Next.js UI.
- Created a UserController ``(./app/Http/Controllers/UserController.php)`` in the Laravel API to handle user-related API requests.
- Exposed it to the routes file ``(./routes/api.php)`` to define the API endpoints for user-related operations.
    - The ``./frontend/server.js`` exposes a NEXT_PUBLIC_API_URL exposes
      port ```3000``` incase it
      does not find it in the .env file, it defaults to http://localhost:3000.
    - Laravel exposes port ```8080```
    - Configured the Laravel Cors to allow
      http://localhost:8080
      inside
      the ``./config/cors.php`` file.
------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
### Dockerization
- There are 2 Dockerfiles with one docker compose file, one for the Laravel API
  and one for the Next.js UI. The Dockerfiles define the environment and dependencies for each service.
- The docker-compose.yml file defines the services, networks, and volumes for the application. It specifies how to build and run the Laravel API, Next.js UI, and MySQL database together.
- ``Dockerfile``: PHP image with MySQL extensions, Composer install, and entrypoint
- ``docker/entrypoint.sh``: waits for MySQL, installs deps if missing, runs backend migrations, starts server
- ``docker-compose.yml``: MySQL + Laravel + Frontend services with ports, envs, volumes
- ``frontend/Dockerfile``: Node image to run custom Express server in dev
- ``.env``: environment vars for the backend and MySQL from Docker

- Finally, I ran the command ``docker compose up --build`` to build and start the containers for the Laravel API, Next.js UI, and MySQL database. This allowed me to test the full stack application locally and ensure that everything was working together as expected.
------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
### Example of payload / response from the backend

```apacheconf
{
    "success": true,
    "data": [
        {
            "id": 4,
            "name": "Jessamine Rogers",
            "dob": "2022-02-03",
            "file_upload": null,
            "created_at": "2026-03-04T20:07:11.000000Z"
        },
        {
            "id": 3,
            "name": "Cherokee Sandoval",
            "dob": "1983-02-12",
            "file_upload": null,
            "created_at": "2026-03-04T16:49:03.000000Z"
        },
        {
            "id": 2,
            "name": "Sierra Macias",
            "dob": "1992-11-24",
            "file_upload": null,
            "created_at": "2026-03-04T16:43:38.000000Z"
        },
        {
            "id": 1,
            "name": "Gloria Parker",
            "dob": "2009-08-06",
            "file_upload": null,
            "created_at": "2026-03-04T16:39:51.000000Z"
        }
    ],
    "message": "User data retrieved successfully"
}
```
# Screenshots

### After running the `docker compose up` command, this will generate link (http://location:3000)
You should be greated with the home page:

![alt text](./screenshots/1.png)

POST user ```(http://localhost:3000/Components/upload)```
![alt text](./screenshots/2.png)

GET user ```(http://localhost:3000/Components/view-uploads)```
![alt text](./screenshots/3.png)

Health Check (Frontend) ```(http://localhost:3000/tests/api-test)```
![alt text](./screenshots/4.png)

Health Check (Backend) ```(http://localhost:3000/tests/api-test)```
![alt text](./screenshots/5.png)

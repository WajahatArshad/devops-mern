# MERN DevOps Project Setup

## Overview

This repository contains three main parts:

- `mern-devops-backend/` – Node.js + Express backend with PostgreSQL and API endpoints
- `mern-devops-frontend/` – React + Vite frontend with task management UI
- `mern-devops-infra/` – Docker Compose infrastructure, Nginx, monitoring, and environment orchestration

The recommended way to run the full system is via the `mern-devops-infra` Docker Compose environment.

---

## Prerequisites

- Git
- Node.js 18+ and npm
- Docker Desktop with WSL integration (Windows)
- Docker Compose or `docker compose`
- Optional: `make` for convenience commands in `mern-devops-infra`

---

## 1. Where to Clone the Repository

For Windows users, there are two valid options:

- **Recommended for WSL workflows:** clone inside the WSL filesystem, for example under `~/projects/DevOps`.
- **Windows drive is also supported:** clone to a Windows path such as `D:\new-folder\DevOps`, especially if you prefer editing files with Windows tools and still use Docker Desktop.

> If you use WSL, make sure Docker Desktop has WSL integration enabled and use VS Code Remote - WSL for the best Linux toolchain experience.

---

## 2. Clone the Repository

### Option A: Clone from Windows PowerShell / CMD

```powershell
cd D:\new-folder
git clone https://github.com/<your-repo>/DevOps.git
cd DevOps
```

### Option B: Clone from WSL Bash

```bash
cd ~/projects
git clone https://github.com/<your-repo>/DevOps.git
cd DevOps
```

> If the repository is already present, continue from the top-level `DevOps` folder.

---

## 3. Run the Full Dev Environment with Docker Compose

The easiest way to start the integrated stack is from `mern-devops-infra`.

### Start services

```bash
cd mern-devops-infra
docker compose -f docker-compose.dev.yml up -d
```

This starts:

- Frontend service on `http://localhost:8436`
- Backend service on `http://localhost:6833`
- Nginx reverse proxy on `http://localhost:8080`
- Prometheus on `http://localhost:9090`
- Grafana on `http://localhost:3001`
- PostgreSQL on `localhost:9598`

### Stop services

```bash
docker compose -f docker-compose.dev.yml down
```

### View logs

```bash
docker compose -f docker-compose.dev.yml logs -f
```

---

## 3. Backend Setup

### Install dependencies

```bash
cd mern-devops-backend
npm install
```

### Create a local `.env` file (optional for standalone backend)

Create `mern-devops-backend/.env` with:

```env
NODE_ENV=development
BACKEND_PORT=5000
LOG_LEVEL=debug
POSTGRES_USER=devuser
POSTGRES_PASSWORD=devpass
POSTGRES_DB=mern_dev
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DATABASE_URL=postgresql://devuser:devpass@localhost:5432/mern_dev
```

### Run backend locally

```bash
npm run dev
```

This starts the backend on `http://localhost:5000`.

### Run tests

```bash
npm test
```

### Lint

```bash
npm run lint
```

---

## 4. Frontend Setup

### Install dependencies

```bash
cd mern-devops-frontend
npm install
```

### Create a local `.env` file (optional for standalone frontend)

Create `mern-devops-frontend/.env` with:

```env
VITE_API_URL=http://localhost:8080/api
```

### Run frontend locally

```bash
npm run dev
```

This starts the frontend on `http://localhost:5173`.

### Run tests

```bash
npm test
```

### Lint and format

```bash
npm run lint
npm run format
```

---

## 5. Infrastructure Setup

### Available compose environments

- `docker-compose.dev.yml` – development environment
- `docker-compose.staging.yml` – staging environment
- `docker-compose.prod.yml` – production environment

### Environment configuration

Development environment variables are stored in:

- `mern-devops-infra/environments/.env.dev`

If you need to change ports or credentials, update that file.

### Recommended commands

From `mern-devops-infra`:

```bash
# Start development environment
docker compose -f docker-compose.dev.yml up -d

# Stop the environment
docker compose -f docker-compose.dev.yml down

# Check status
docker compose -f docker-compose.dev.yml ps

# View logs
docker compose -f docker-compose.dev.yml logs -f
```

If `make` is installed you can use the repository Makefile shortcuts:

```bash
make dev-up
make dev-down
make dev-logs
make health-dev
```

---

## 6. Verify the Project is Working

### 6.1 Verify Docker containers

From `mern-devops-infra`:

```bash
docker compose -f docker-compose.dev.yml ps
```

Ensure these containers are running:

- `mern-dev-frontend`
- `mern-dev-backend`
- `mern-dev-postgres`
- `mern-dev-nginx`
- `mern-dev-prometheus`
- `mern-dev-grafana`

### 6.2 Verify backend health endpoint

```bash
curl http://localhost:6833/health
```

Expected result: JSON status response from backend.

### 6.3 Verify frontend app

Open in browser:

```text
http://localhost:8436
```

The UI should load and show the task list interface.

### 6.4 Verify Nginx proxy

Open in browser:

```text
http://localhost:8080
```

The proxy should route requests to the frontend and backend through `/api`.

### 6.5 Verify API through proxy

```bash
curl http://localhost:8080/api/tasks
```

Expected result: JSON array of tasks.

### 6.6 Verify monitoring

- Prometheus: `http://localhost:9090`
- Grafana: `http://localhost:3001` (admin password: `admin123`)

---

## 7. What Each Part Does

### Backend

- Hosts REST API for tasks
- Connects to PostgreSQL via `pg`
- Serves health checks at `/health`
- Exposes CRUD endpoints under `/tasks`
- Includes tests with Jest + Supertest

### Frontend

- React task management UI
- Uses Axios to call the backend API
- Includes components for task creation, list, and health status
- Built with Vite and tested with Vitest

### Infrastructure

- Docker Compose orchestration for the full stack
- Nginx reverse proxy for frontend and API routing
- PostgreSQL database container with init scripts
- Prometheus and Grafana for observability
- Environment files for dev/staging/prod

---

## 8. Additional Notes

- The `mern-devops-infra/` folder is the main orchestration layer for Docker-based deployment.
- The frontend and backend can run independently for development without Docker.
- Use the development environment when you want the full integrated stack with monitoring and proxy.
- Use the backend and frontend local runs when modifying code fast and debugging isolated services.

---

## 9. Troubleshooting

### If a container fails

```bash
docker compose -f docker-compose.dev.yml logs <service-name>
```

Example:

```bash
docker compose -f docker-compose.dev.yml logs backend
```

### If ports are already in use

Check current listeners and update `mern-devops-infra/environments/.env.dev` accordingly.

### If frontend cannot reach API

Confirm `VITE_API_URL` is set to `http://localhost:8080/api` and restart the frontend.

### If database is missing

Confirm PostgreSQL is healthy and the init script `backend/migrations/001_create_tasks_table.sql` ran successfully.

---

## 10. Quick Command Reference

```bash
# Start full dev stack
cd mern-devops-infra
docker compose -f docker-compose.dev.yml up -d

# Stop full dev stack
docker compose -f docker-compose.dev.yml down

# Run backend locally
cd ../mern-devops-backend
npm install
npm run dev

# Run frontend locally
cd ../mern-devops-frontend
npm install
npm run dev

# Run backend tests
cd ../mern-devops-backend
npm test

# Run frontend tests
cd ../mern-devops-frontend
npm test
```

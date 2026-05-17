# MERN DevOps Infrastructure - Detailed Implementation Plan

## Project Overview
A production-grade MERN + DevOps platform with Docker, Kubernetes-ready architecture, monitoring, logging, CI/CD, and multi-environment deployment.

**3 Repositories**:
- `mern-devops-frontend`: React + Vite + Vitest
- `mern-devops-backend`: Node.js + Express + PostgreSQL
- `mern-devops-infra`: Orchestration, Docker Compose, GitHub Actions (git submodules)

---

## Phase 1: Repository Setup & Infrastructure Foundation
**Goal**: Create 3 repositories with proper branch strategy and directory structure.

### Tasks:
1. **Create mern-devops-infra repository**
   - Initialize git repo with main, staging, dev branches
   - Create directory structure
   - Initialize as git submodule parent

2. **Configure Git Submodules**
   - Add mern-devops-frontend as submodule → /frontend
   - Add mern-devops-backend as submodule → /backend

3. **Create Directory Structure in Infra**
   ```
   mern-devops-infra/
   ├── frontend/              # git submodule
   ├── backend/               # git submodule
   ├── nginx/                 # Nginx configuration
   │   ├── nginx.conf
   │   ├── conf.d/
   │   │   ├── dev.conf
   │   │   ├── staging.conf
   │   │   └── prod.conf
   ├── monitoring/            # Prometheus + Grafana
   │   ├── prometheus/
   │   │   ├── prometheus.yml
   │   │   └── alerts.yml
   │   ├── grafana/
   │   │   └── provisioning/
   │   │       ├── dashboards/
   │   │       └── datasources/
   ├── scripts/               # Utility scripts
   │   ├── backup.sh
   │   ├── restore.sh
   │   ├── setup-runner.sh
   │   └── healthcheck.sh
   ├── environments/          # Environment configs
   │   ├── .env.dev
   │   ├── .env.staging
   │   └── .env.prod
   ├── docker/                # Dockerfiles & configs
   │   ├── docker-compose.dev.yml
   │   ├── docker-compose.staging.yml
   │   └── docker-compose.prod.yml
   ├── logs/                  # Log directory
   │   ├── nginx/
   │   ├── backend/
   │   └── docker/
   ├── backups/               # Database backups
   ├── .github/workflows/     # GitHub Actions
   │   ├── deploy.yml
   │   ├── healthcheck.yml
   │   └── infrastructure.yml
   ├── docker-compose.dev.yml
   ├── docker-compose.staging.yml
   ├── docker-compose.prod.yml
   └── README.md
   ```

4. **Setup Branch Protection Rules (All 3 repos)**
   - Branches: main, staging, dev
   - Rules:
     - No direct pushes (PR required)
     - Require pull request reviews (1 approval)
     - Require status checks before merge
     - Require branches to be up to date
     - Enforce code review dismissals
     - Protect against force pushes
     - Allow deletions: disabled

**Status**: ⏳ Not Started

---

## Phase 2: Frontend Implementation (React + Vite + Vitest)
**Goal**: Create a modern React frontend with API integration and testing.

### Requirements:
- React 18+ with Vite bundler
- Todo CRUD UI (Create, Read, Update, Delete tasks)
- API integration with backend
- Health status page
- Vitest for unit testing
- Environment-specific configuration
- Multi-stage Dockerfile

### Tasks:
1. **Create Frontend Repository**
   - Project structure with Vite
   - Install dependencies: React, Axios, Vitest, React Testing Library

2. **Implement Components**
   - `TodoList`: Display all tasks
   - `TodoItem`: Individual task with actions
   - `TodoForm`: Create new task
   - `HealthCheck`: Display system health
   - `App`: Main component with routing

3. **Implement API Service**
   - Axios instance with environment-based URL
   - GET /tasks
   - POST /tasks
   - PUT /tasks/:id
   - DELETE /tasks/:id
   - GET /health

4. **Add Environment Configuration**
   - `.env.dev` → http://localhost:6833/api
   - `.env.staging` → http://nginx:80/api
   - `.env.prod` → http://nginx:80/api

5. **Create Dockerfiles**
   - `Dockerfile.dev`: Direct Vite dev server (port 5173)
   - `Dockerfile`: Multi-stage production build

6. **Add Vitest Unit Tests**
   - Component render tests
   - API service tests
   - Form validation tests

7. **Add nginx Configuration**
   - Static file serving
   - Gzip compression

**Ports**:
- Internal: 5173 (Vite dev server)
- External: dev=8436, staging=8437, prod=8438

**Status**: ⏳ Not Started

---

## Phase 3: Backend Implementation (Express + PostgreSQL)
**Goal**: Create a robust Node.js API with database integration and testing.

### Requirements:
- Node.js 18+ with Express.js
- PostgreSQL with connection pooling
- Raw SQL queries (no ORM)
- REST API for Todo CRUD
- Health check endpoint
- Structured JSON logging (Pino or Winston)
- Jest + Supertest for testing
- Multi-stage Dockerfile

### Tasks:
1. **Create Backend Repository**
   - Express app structure
   - Install dependencies: pg, express, pino/winston, dotenv, jest, supertest

2. **Setup PostgreSQL Connection**
   - Connection pool configuration
   - Connection error handling
   - Health check query

3. **Implement API Routes**
   - GET /health → returns { status: "ok", timestamp }
   - GET /tasks → return all tasks
   - POST /tasks → create new task
   - PUT /tasks/:id → update task
   - DELETE /tasks/:id → delete task

4. **Implement Database Layer**
   - Raw SQL queries for all operations
   - Transaction support for complex operations
   - Error handling and validation

5. **Setup Structured Logging**
   - Request logging middleware
   - Error logging
   - Pino transport configuration

6. **Create Dockerfiles**
   - `Dockerfile.dev`: Direct Node.js with nodemon
   - `Dockerfile`: Multi-stage production build

7. **Add Jest Tests**
   - API endpoint tests
   - Database connection tests
   - Health check tests
   - CRUD operation tests

8. **Add Supertest Integration Tests**
   - Test full request/response cycle
   - Database transaction rollback between tests

**Ports**:
- Internal: 5000 (Express app)
- External: dev=6833, staging=6834, prod=6835

**Status**: ⏳ Not Started

---

## Phase 4: PostgreSQL Database
**Goal**: Create persistent database with schema, migrations, and health checks.

### Tasks:
1. **Create Schema SQL**
   ```sql
   CREATE TABLE tasks (
     id SERIAL PRIMARY KEY,
     title VARCHAR(255) NOT NULL,
     description TEXT,
     status VARCHAR(50) DEFAULT 'pending',
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

2. **Create Initialization Scripts**
   - `migrations/001_create_tasks_table.sql`
   - `migrations/002_seed_data.sql`

3. **Add Health Checks**
   - Docker healthcheck using `pg_isready`
   - Backend health endpoint queries database

4. **Configure Named Volumes**
   - Persistent PostgreSQL data
   - Backup volume for pg_dump files

**Ports**:
- Internal: 5432
- External: dev=9598, staging=9599, prod=9600

**Status**: ⏳ Not Started

---

## Phase 5: Docker & Docker Compose
**Goal**: Create multi-stage Dockerfiles and environment-specific compose files.

### Tasks:
1. **Create Multi-stage Dockerfiles**
   - Frontend: Node builder → nginx (production)
   - Backend: Node builder → node (production)

2. **Create docker-compose.dev.yml**
   - Services: frontend, backend, postgres, nginx
   - Environment: mern-dev
   - Volume mounts for live reload
   - Port mappings (8436, 6833, 9598, 8080)

3. **Create docker-compose.staging.yml**
   - Similar to dev but production images
   - Environment: mern-staging
   - Port mappings (8437, 6834, 9599, 8081)

4. **Create docker-compose.prod.yml**
   - Same structure
   - Environment: mern-prod
   - Port mappings (8438, 6835, 9600, 8082)

5. **Create .env Files**
   ```
   .env.dev:
     - POSTGRES_USER=devuser
     - POSTGRES_PASSWORD=devpass
     - POSTGRES_DB=mern_dev
     - DATABASE_URL=postgresql://...
     - NODE_ENV=development
     - FRONTEND_URL=http://localhost:8436
     - BACKEND_URL=http://localhost:6833

   .env.staging:
     - Similar but for staging environment

   .env.prod:
     - Similar but for production
   ```

6. **Configure Health Checks**
   - Frontend: curl http://localhost:5173
   - Backend: curl http://localhost:5000/health
   - PostgreSQL: pg_isready
   - Nginx: curl http://localhost:80/health

**Status**: ⏳ Not Started

---

## Phase 6: Nginx Reverse Proxy
**Goal**: Configure nginx as reverse proxy with routing and static serving.

### Tasks:
1. **Create Nginx Configuration**
   - `nginx/nginx.conf`: Main configuration
   - `nginx/conf.d/dev.conf`: Dev environment
   - `nginx/conf.d/staging.conf`: Staging
   - `nginx/conf.d/prod.conf`: Production

2. **Configure Routing**
   ```nginx
   / → frontend (port 5173 or static files)
   /api → backend (port 5000)
   /health → health check endpoint
   /api/health → backend health
   ```

3. **Add Security & Performance**
   - Gzip compression for text
   - Client max body size
   - Cache control headers
   - Access logs
   - Error logs

4. **Setup SSL-Ready Config**
   - Comment SSL directives for future use
   - SSL cert paths defined

**Ports**:
- External: dev=8080, staging=8081, prod=8082

**Status**: ⏳ Not Started

---

## Phase 7: Monitoring (Prometheus + Grafana)
**Goal**: Add container and application metrics visibility.

### Tasks:
1. **Setup Prometheus**
   - `monitoring/prometheus/prometheus.yml`
   - Scrape configs:
     - Backend metrics (http://backend:5000/metrics)
     - Docker container metrics via cAdvisor
   - Alert rules configuration

2. **Setup Grafana**
   - `monitoring/grafana/provisioning/datasources/prometheus.yml`
   - `monitoring/grafana/provisioning/dashboards/`

3. **Create Dashboards**
   - Container metrics (CPU, memory, uptime)
   - Request counts and latency
   - Backend custom metrics
   - PostgreSQL metrics

4. **Add to docker-compose**
   - Prometheus service (port 9090)
   - Grafana service (port 3001)
   - cAdvisor for container metrics

**Ports**:
- Prometheus: 9090
- Grafana: 3001

**Status**: ⏳ Not Started

---

## Phase 8: Logging Strategy
**Goal**: Implement centralized structured logging.

### Tasks:
1. **Backend Structured Logging**
   - Implement Pino or Winston
   - JSON log format
   - Request ID tracking
   - Log levels (info, warn, error)

2. **Nginx Logging**
   - Access log format
   - Error log routing
   - Log to `logs/nginx/`

3. **Docker Logging**
   - Use Docker's json-file driver
   - Configure log rotation
   - View via `docker logs`

4. **Log Directory Structure**
   ```
   logs/
   ├── nginx/
   │   ├── access.log
   │   └── error.log
   ├── backend/
   │   └── app.log
   └── docker/
       └── docker-compose.log
   ```

5. **Documentation**
   - Explain logs → metrics → monitoring → alerting
   - Future: ELK stack, Loki, Grafana Logs

**Status**: ⏳ Not Started

---

## Phase 9: CI/CD with GitHub Actions
**Goal**: Implement automated testing, building, and deployment.

### Frontend Workflow (.github/workflows/frontend.yml)
1. **Triggers**: Push to dev/staging/main
2. **Steps**:
   - Checkout code
   - Install dependencies
   - Run eslint/prettier
   - Run Vitest
   - Build Docker image
   - Push to registry (later)

### Backend Workflow (.github/workflows/backend.yml)
1. **Triggers**: Push to dev/staging/main
2. **Steps**:
   - Checkout code
   - Install dependencies
   - Run eslint
   - Run Jest tests
   - Run Supertest integration tests
   - Build Docker image
   - Push to registry (later)

### Infra Workflow (.github/workflows/deploy.yml)
1. **Triggers**: Push to infra repo branches
2. **Steps**:
   - Pull latest submodule commits
   - Validate compose files
   - Deploy via `docker compose up -d` to WSL
   - Run health checks
   - Verify deployment

### Self-Hosted Runner Setup
- GitHub Actions runner in WSL Ubuntu
- Auto-start on boot
- Persistent service

**Status**: ⏳ Not Started

---

## Phase 10: Database Backups & Restore
**Goal**: Implement backup and restore strategy.

### Tasks:
1. **Create Backup Script** (scripts/backup.sh)
   ```bash
   - Accept environment parameter (dev/staging/prod)
   - Run pg_dump with timestamp
   - Save to backups/ directory
   - Compress backup
   - Optional: upload to cloud (later)
   ```

2. **Create Restore Script** (scripts/restore.sh)
   ```bash
   - Accept backup file path
   - Verify database connection
   - Run pg_restore
   - Verify data integrity
   ```

3. **Create healthcheck Script** (scripts/healthcheck.sh)
   - Check all services are running
   - Verify database connectivity
   - Verify API endpoints
   - Return status

4. **Documentation**
   - Backup strategy
   - Restore procedure
   - Automated backup scheduling (cron)
   - Disaster recovery plan

**Status**: ⏳ Not Started

---

## Phase 11: Documentation & README
**Goal**: Create comprehensive, interview-ready documentation.

### README Sections:
1. **Architecture Overview**
   - System diagram (ASCII or Mermaid)
   - Component descriptions
   - Data flow

2. **Repository Structure**
   - Frontend repo overview
   - Backend repo overview
   - Infra repo overview
   - Git submodules explanation

3. **Quick Start Guide**
   - WSL Ubuntu setup (detailed)
   - Docker Desktop setup
   - Clone with submodules
   - docker compose up -d
   - Access URLs

4. **Technology Stack**
   - Frontend: React 18, Vite, Vitest
   - Backend: Node.js 18, Express, PostgreSQL
   - Infra: Docker, Docker Compose, nginx
   - Monitoring: Prometheus, Grafana
   - CI/CD: GitHub Actions

5. **Branch Strategy**
   - Git flow: feature/* → dev → staging → main
   - Branch protection rules
   - PR requirements

6. **CI/CD Explanation**
   - Workflow diagrams
   - What triggers deployment
   - How to verify deployment
   - Rollback procedure

7. **Docker & Compose**
   - Multi-stage builds explanation
   - Volume management
   - Network configuration
   - Health checks

8. **Monitoring & Observability**
   - Prometheus setup
   - Grafana access (localhost:3001)
   - Available dashboards
   - How to create custom dashboards

9. **Logging**
   - Log locations
   - How to view logs
   - Future: ELK stack setup

10. **Database**
    - Schema diagram
    - Backup/restore guide
    - Migration procedure

11. **WSL & GitHub Runner**
    - Docker WSL integration steps
    - SSH setup
    - Self-hosted runner installation
    - Runner startup/stop

12. **Troubleshooting**
    - Port conflicts
    - Volume permission issues
    - Database connection problems
    - Docker network issues

13. **Scaling Strategy**
    - Load balancing
    - Database replication
    - Future: Kubernetes migration

14. **VPS Migration Path**
    - How to deploy to cloud VPS
    - HTTPS/Let's Encrypt setup
    - Domain configuration

15. **Security Practices**
    - No hardcoded secrets
    - GitHub Secrets usage
    - Environment variable management
    - Future: secret managers

16. **Contributing**
    - Development setup
    - Code style guidelines
    - Testing requirements
    - PR process

**Status**: ⏳ Not Started

---

## Key Milestones

| Phase | Milestone | Status |
|-------|-----------|--------|
| 1 | Repos setup with branch protection | ⏳ |
| 2 | Frontend with Todo UI + tests | ⏳ |
| 3 | Backend API + database + tests | ⏳ |
| 4 | PostgreSQL schema + migrations | ⏳ |
| 5 | Docker & Compose multi-environment | ⏳ |
| 6 | Nginx reverse proxy configured | ⏳ |
| 7 | Prometheus + Grafana monitoring | ⏳ |
| 8 | Structured logging implemented | ⏳ |
| 9 | GitHub Actions CI/CD workflows | ⏳ |
| 10 | Backup/restore scripts working | ⏳ |
| 11 | Complete README + documentation | ✅ (This document) |

---

## Success Criteria
- [ ] All 3 repositories created with branch protection
- [ ] Frontend fully functional with API integration
- [ ] Backend API fully functional with database
- [ ] All environments (dev/staging/prod) running simultaneously
- [ ] Monitoring and logging fully operational
- [ ] CI/CD pipelines automated and tested
- [ ] Backup/restore processes verified
- [ ] Production-grade README completed

---

## Time Estimate
- **Phase 1**: 2-3 hours
- **Phase 2**: 4-5 hours
- **Phase 3**: 5-6 hours
- **Phase 4**: 2-3 hours
- **Phase 5**: 3-4 hours
- **Phase 6**: 2-3 hours
- **Phase 7**: 3-4 hours
- **Phase 8**: 2-3 hours
- **Phase 9**: 4-5 hours
- **Phase 10**: 2-3 hours
- **Phase 11**: 3-4 hours

**Total Estimated Time**: 32-43 hours

---

Let's begin Phase 1!

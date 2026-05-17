# MERN DevOps Infrastructure - Complete Documentation

> A production-grade MERN + DevOps platform showcasing Docker, Kubernetes-ready architecture, monitoring, logging, CI/CD, and multi-environment deployment.

## 📑 Table of Contents

1. [Quick Start](#quick-start)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Repository Structure](#repository-structure)
5. [Environments](#environments)
6. [Docker & Compose](#docker--compose)
7. [API Documentation](#api-documentation)
8. [Monitoring & Logging](#monitoring--logging)
9. [CI/CD Pipelines](#cicd-pipelines)
10. [Database Management](#database-management)
11. [Development Workflow](#development-workflow)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)
14. [Contributing](#contributing)

---

## 🚀 Quick Start

### Prerequisites
- Docker Desktop with WSL 2 integration ([Setup Guide](./WSL_SETUP_GUIDE.md))
- Git with SSH keys configured
- Make (included in Linux/macOS, WSL)

### Clone & Run
```bash
# Clone with submodules
git clone --recurse-submodules https://github.com/yourusername/mern-devops-infra.git
cd mern-devops-infra

# Start development environment
make dev-up

# Access services
Frontend:    http://localhost:8436
Backend API: http://localhost:6833
Nginx:       http://localhost:8080
Grafana:     http://localhost:3001 (admin/admin123)
Prometheus:  http://localhost:9090
```

### Check Health
```bash
make health-dev
```

---

## 🏗️ Architecture

### High-Level Diagram
```
┌────────────────────────────────────────────────────────────┐
│                    User Browser                             │
└─────────────────────────┬──────────────────────────────────┘
                          │ HTTP
                          ▼
┌─────────────────────────────────────────────────────────────┐
│              Nginx Reverse Proxy                             │
│  (Port: dev=8080, staging=8081, prod=8082)                  │
│                                                               │
│  /              → Frontend (React + Vite)                    │
│  /api/*         → Backend (Express API)                      │
│  /health        → Status check                               │
└──────────────┬──────────────────────────┬──────────────────┘
               │                          │
               ▼                          ▼
         ┌─────────────┐         ┌──────────────────┐
         │   Frontend  │         │ Backend (Node)   │
         │ (Port 5173) │         │  (Port 5000)     │
         │ React+Vite  │         │  Express.js      │
         │   Hot HMR   │         │  Health check    │
         └─────────────┘         │  JSON logging    │
                                 └────────┬─────────┘
                                          │
                                          ▼
                        ┌──────────────────────────────┐
                        │  PostgreSQL (Port 5432)      │
                        │  Connection Pool             │
                        │  Named Volume (persistent)   │
                        └──────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│            Monitoring & Observability Stack                  │
│                                                               │
│  Prometheus (9090)  →  Grafana (3001)  →  Dashboards       │
│  Metrics scraping   ←  Data visualization                    │
│                                                               │
│  Backends expose:  /metrics endpoint                         │
│  Containers:       cAdvisor metrics                          │
└─────────────────────────────────────────────────────────────┘
```

### Deployment Topology
```
mern-devops-infra (Git Submodule Parent)
│
├── docker-compose.dev.yml       (Development)
├── docker-compose.staging.yml   (Staging)
├── docker-compose.prod.yml      (Production)
│
├── frontend/ (Git Submodule)
│   └── Built as: Node builder → Nginx production image
│
├── backend/ (Git Submodule)
│   └── Built as: Node builder → Node production image
│
├── nginx/
│   └── Configs for each environment
│
├── monitoring/
│   ├── prometheus/ (Metrics collection)
│   └── grafana/ (Visualization)
│
└── scripts/
    ├── backup.sh (Database backup)
    ├── restore.sh (Database restore)
    └── healthcheck.sh (Service status)
```

---

## 💻 Technology Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.x | UI framework |
| **Vite** | 5.x | Fast bundler |
| **Vitest** | 1.x | Unit testing |
| **Axios** | 1.6.x | HTTP client |
| **Nginx** | Latest | Production serving |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | 18-alpine | Runtime |
| **Express** | 4.18.x | Web framework |
| **PostgreSQL** | 15-alpine | Database |
| **pg** | 8.11.x | Database driver |
| **Pino** | 8.17.x | JSON logging |
| **Jest** | 29.x | Unit testing |
| **Supertest** | 6.x | API testing |

### Infrastructure
| Technology | Version | Purpose |
|---|---|---|
| **Docker** | 24.x | Containerization |
| **Docker Compose** | 2.x | Orchestration |
| **Nginx** | Latest | Reverse proxy |
| **Prometheus** | Latest | Metrics |
| **Grafana** | Latest | Visualization |
| **GitHub Actions** | N/A | CI/CD |

---

## 📁 Repository Structure

### Main Directory
```
mern-devops-infra/
├── frontend/                          # Git Submodule
│   ├── src/
│   │   ├── components/                # React components
│   │   ├── services/                  # API integration
│   │   ├── hooks/                     # Custom hooks
│   │   ├── __tests__/                 # Test files
│   │   ├── App.jsx                    # Root component
│   │   └── main.jsx                   # Entry point
│   ├── Dockerfile                     # Production build
│   ├── Dockerfile.dev                 # Development
│   ├── package.json                   # Dependencies
│   ├── vite.config.js                 # Vite config
│   ├── vitest.config.js               # Test config
│   └── README.md
│
├── backend/                           # Git Submodule
│   ├── src/
│   │   ├── controllers/               # Route handlers
│   │   ├── routes/                    # Route definitions
│   │   ├── middleware/                # Express middleware
│   │   ├── utils/                     # Helper functions
│   │   ├── models/                    # Data models
│   │   ├── db.js                      # Database setup
│   │   └── index.js                   # App entry point
│   ├── migrations/                    # SQL migrations
│   ├── __tests__/                     # Test files
│   ├── Dockerfile                     # Production build
│   ├── Dockerfile.dev                 # Development
│   ├── package.json                   # Dependencies
│   ├── jest.config.js                 # Test config
│   └── README.md
│
├── nginx/
│   ├── nginx.conf                     # Main configuration
│   └── conf.d/
│       ├── dev.conf                   # Dev routing
│       ├── staging.conf               # Staging routing
│       └── prod.conf                  # Production routing
│
├── monitoring/
│   ├── prometheus/
│   │   ├── prometheus.yml             # Scrape config
│   │   └── alerts.yml                 # Alert rules
│   └── grafana/
│       ├── provisioning/
│       │   ├── dashboards/            # Dashboard JSON files
│       │   └── datasources/           # Datasource config
│
├── scripts/
│   ├── backup.sh                      # Database backup
│   ├── restore.sh                     # Database restore
│   └── healthcheck.sh                 # Service health check
│
├── environments/
│   ├── .env.dev                       # Dev environment
│   ├── .env.staging                   # Staging environment
│   └── .env.prod                      # Production environment
│
├── .github/workflows/
│   ├── frontend.yml                   # Frontend CI/CD
│   ├── backend.yml                    # Backend CI/CD
│   └── deploy.yml                     # Deployment pipeline
│
├── logs/
│   ├── nginx/                         # Nginx logs
│   └── backend/                       # Backend logs
│
├── backups/                           # Database backups
│
├── docker-compose.dev.yml             # Dev composition
├── docker-compose.staging.yml         # Staging composition
├── docker-compose.prod.yml            # Production composition
│
├── Makefile                           # Development commands
├── README.md                          # Main documentation
├── WSL_SETUP_GUIDE.md                 # WSL setup instructions
└── PROGRESS_SUMMARY.md                # Implementation progress
```

---

## 🌍 Environments

All three environments run **simultaneously** with isolated networks and volumes.

### Development Environment
```bash
make dev-up
```

| Service | Port | Features |
|---------|------|----------|
| Frontend | 8436 | Hot reload with Vite |
| Backend | 6833 | Hot reload with nodemon |
| PostgreSQL | 9598 | In-memory optional |
| Nginx | 8080 | Development routing |
| Prometheus | 9090 | Metrics collection |
| Grafana | 3001 | Dashboards |

**Access**:
- Frontend: http://localhost:8436
- Backend: http://localhost:6833
- API: http://localhost:8080/api

### Staging Environment
```bash
make staging-up
```

| Service | Port | Features |
|---------|------|----------|
| Frontend | 8437 | Production build |
| Backend | 6834 | Production mode |
| PostgreSQL | 9599 | Persistent volume |
| Nginx | 8081 | Production routing |
| Prometheus | 9090 | Metrics |
| Grafana | 3002 | Dashboards |

### Production Environment
```bash
make prod-up
```

| Service | Port | Features |
|---------|------|----------|
| Frontend | 8438 | Optimized build |
| Backend | 6835 | Production hardened |
| PostgreSQL | 9600 | Backed up regularly |
| Nginx | 8082 | SSL-ready |
| Prometheus | 9091 | Metrics |
| Grafana | 3003 | Dashboards |

---

## 🐳 Docker & Compose

### Multi-Stage Builds

**Frontend**:
```dockerfile
Stage 1: Node 18 (builder)
  → npm ci
  → npm run build
  → outputs: dist/

Stage 2: Nginx (runtime)
  → COPY dist/ from Stage 1
  → Production serving
  → ~50MB final image
```

**Backend**:
```dockerfile
Stage 1: Node 18 (builder)
  → npm ci --only=production
  → outputs: node_modules/

Stage 2: Node 18 (runtime)
  → COPY node_modules/ from Stage 1
  → Non-root user (nodejs:nodejs)
  → Health check
  → ~200MB final image
```

### Networking

```bash
# Each environment has isolated network
dev:     mern-dev-network
staging: mern-staging-network
prod:    mern-prod-network

# Services communicate via DNS names:
backend:5000       # Inside network
nginx:80           # Inside network
postgres:5432      # Inside network
```

### Volumes

```bash
# Named volumes (persistent data)
postgres_dev_data       → /var/lib/postgresql/data (dev)
postgres_staging_data   → /var/lib/postgresql/data (staging)
postgres_prod_data      → /var/lib/postgresql/data (prod)
prometheus_*_data       → Prometheus storage
grafana_*_data          → Grafana storage

# Bind mounts (development)
./nginx/              → /etc/nginx/ (ro)
./frontend/           → /app (backend:latest)
./backend/            → /app (backend:latest)
```

### Health Checks

```yaml
# Every service has health checks
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost/"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 10s
```

---

## 📡 API Documentation

### Base URL
```
Development:  http://localhost:8080/api
Staging:      http://localhost:8081/api
Production:   http://localhost:8082/api
```

### Endpoints

#### Health Check
```http
GET /health

Response: 200 OK
{
  "status": "ok",
  "service": "backend",
  "timestamp": "2024-01-01T12:00:00Z",
  "database": "ok"
}
```

#### Get All Tasks
```http
GET /tasks

Response: 200 OK
[
  {
    "id": 1,
    "title": "Setup Docker",
    "description": "Configure Docker environment",
    "status": "completed",
    "created_at": "2024-01-01T10:00:00Z",
    "updated_at": "2024-01-01T11:00:00Z"
  }
]
```

#### Create Task
```http
POST /tasks
Content-Type: application/json

{
  "title": "Task title",
  "description": "Task description",
  "status": "pending"
}

Response: 201 Created
{
  "id": 2,
  "title": "Task title",
  "description": "Task description",
  "status": "pending",
  "created_at": "2024-01-01T12:00:00Z",
  "updated_at": "2024-01-01T12:00:00Z"
}
```

#### Update Task
```http
PUT /tasks/:id
Content-Type: application/json

{
  "title": "Updated title",
  "status": "completed"
}

Response: 200 OK
{same as Create response}
```

#### Delete Task
```http
DELETE /tasks/:id

Response: 204 No Content
```

---

## 📊 Monitoring & Logging

### Prometheus

**Scrape Targets**:
- Backend metrics: `http://backend:5000/metrics`
- cAdvisor: Docker container metrics
- Prometheus self-monitoring

**Metrics Collected**:
- Request rates (`http_requests_total`)
- Response times (`http_request_duration_seconds`)
- Container CPU, memory, network I/O
- Service uptime

**Access**: http://localhost:9090 (dev)

### Grafana

**Dashboards**:
1. **Backend Monitoring**
   - Service status (up/down)
   - Request rates
   - Response times (p95, p99)

2. **Infrastructure Monitoring**
   - Container CPU usage
   - Container memory usage
   - Container uptime
   - Network I/O

**Access**: http://localhost:3001 (admin/admin123)

**Default Datasource**: Prometheus (pre-configured)

### Logging

**Backend Logs** (Pino):
```json
{
  "level": 20,
  "time": 1672556400000,
  "pid": 1,
  "hostname": "backend",
  "req": {
    "method": "GET",
    "url": "/tasks",
    "id": "req-123",
    "ip": "172.18.0.3"
  },
  "msg": "Request received"
}
```

**Nginx Logs**:
```
172.18.0.2 - - [01/Jan/2024:12:00:00 +0000] "GET /health HTTP/1.1" 200 7 "-" "curl/7.85.0"
```

**View Logs**:
```bash
# All services
make dev-logs

# Specific service
make dev-logs-backend
docker-compose -f docker-compose.dev.yml logs -f nginx
```

---

## 🔄 CI/CD Pipelines

### Frontend Workflow
**Triggered by**: Push to main/staging/dev (path: frontend/**)

**Steps**:
1. Lint code (ESLint)
2. Run tests (Vitest)
3. Build application
4. Build Docker image (if test passes)

**Success**: ✅ Image ready for deployment

### Backend Workflow
**Triggered by**: Push to main/staging/dev (path: backend/**)

**Steps**:
1. Start PostgreSQL service
2. Lint code (ESLint)
3. Run unit tests (Jest)
4. Run integration tests (Supertest)
5. Build Docker image (if tests pass)

**Success**: ✅ Image ready for deployment

### Deploy Workflow
**Triggered by**: Push to main/staging/dev (path: docker-compose.*, nginx/*, monitoring/**, scripts/**)

**Deployment Logic**:
```
main   → Production (docker-compose.prod.yml)
staging → Staging (docker-compose.staging.yml)
dev    → Development (docker-compose.dev.yml)
```

**Steps**:
1. Validate docker-compose files
2. Validate scripts
3. Deploy services: `docker-compose up -d`
4. Wait for services (10s)
5. Run health checks
6. Verify deployment

**Success**: ✅ Services running with health checks passing

---

## 💾 Database Management

### Schema

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);
```

### Migrations

Migration files are executed automatically on container startup:
```bash
docker-compose up
# → Container mounts ./backend/migrations/
# → PostgreSQL executes *.sql files
# → Schema created
# → Seed data inserted
```

### Backup & Restore

**Create Backup**:
```bash
make backup-dev
# Creates: backups/backup_dev_20240101_120000.sql.gz
```

**Restore Backup**:
```bash
bash scripts/restore.sh dev ./backups/backup_dev_20240101_120000.sql.gz
```

**Automated Backups** (Production):
```bash
# Cron job (Linux/Mac)
0 2 * * * cd /path/to/mern-devops-infra && bash scripts/backup.sh prod
```

---

## 👨‍💻 Development Workflow

### Quick Setup
```bash
cd ~/projects/mern-devops-infra
git pull origin dev
git submodule update --remote
make dev-up
```

### Make Commands

```bash
# Start/Stop
make dev-up              # Start development
make dev-down            # Stop development
make all-up              # Start all (dev+staging+prod)
make all-down            # Stop all

# Logs
make dev-logs            # All logs
make dev-logs-backend    # Backend only
make dev-logs-frontend   # Frontend only
make dev-logs-db         # Database only

# Health & Monitoring
make health-dev          # Check service status
make status              # Show all containers
make ps                  # List containers

# Database
make backup-dev          # Backup database
make backup-staging
make backup-prod

# Cleanup
make clean-dev           # Remove containers + volumes
make clean-all           # Remove all environments
```

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/add-authentication

# Make changes in frontend/ or backend/
cd frontend
npm install new-package
npm test
git add src/
git commit -m "Add authentication"

# Push to GitHub
git push origin feature/add-authentication

# Create Pull Request
# → GitHub Actions runs automatically
# → CI/CD tests your changes
# → Merge to dev after approval
```

---

## 🚀 Deployment

### Local Deployment (WSL)

**Development**:
```bash
make dev-up
# Services run locally
# Changes auto-reload
# Good for testing
```

**Staging**:
```bash
make staging-up
# Production builds
# No hot reload
# Simulates production
```

**Production**:
```bash
make prod-up
# Optimized builds
# All security enabled
# Health checks essential
```

### Cloud Deployment (Future)

The architecture supports:
- AWS EC2 + Docker
- DigitalOcean App Platform
- Heroku (with buildpacks)
- Kubernetes (Minikube → GKE)

**Next Steps**:
1. Setup cloud VPS
2. Install Docker
3. Clone repository
4. Add HTTPS (Let's Encrypt)
5. Run: `docker-compose -f docker-compose.prod.yml up -d`

---

## 🔧 Troubleshooting

### Services Won't Start
```bash
# Check logs
make dev-logs

# Check port conflicts
lsof -i :8080
kill -9 <PID>

# Rebuild images
docker-compose -f docker-compose.dev.yml build --no-cache
make dev-up
```

### Database Connection Error
```bash
# Ensure PostgreSQL is healthy
docker-compose -f docker-compose.dev.yml logs postgres

# Wait for PostgreSQL
make dev-logs | grep "postgres_1.*ready"

# Restart database
docker-compose -f docker-compose.dev.yml restart postgres
```

### Memory Issues
```bash
# Check WSL memory
wsl.exe -l -v

# Increase WSL memory (~\.wslconfig)
[wsl2]
memory=8GB
swap=4GB
processors=4

# Then restart WSL
wsl --shutdown
```

### Network Issues in WSL
```bash
# Get Windows IP (Linux doesn't have localhost to Windows by default)
cat /etc/resolv.conf | grep nameserver

# Or use WSL hostname
curl http://$(hostname -I | awk '{print $1}'):8080
```

---

## 🤝 Contributing

### Before You Start
1. Read [WSL_SETUP_GUIDE.md](./WSL_SETUP_GUIDE.md)
2. Ensure all services are healthy: `make health-dev`
3. Create feature branch: `git checkout -b feature/your-feature`

### During Development
1. **Frontend Changes**:
   ```bash
   cd frontend
   npm run dev
   # Hot reload enabled
   npm test
   npm run lint
   ```

2. **Backend Changes**:
   ```bash
   cd backend
   npm run dev
   # nodemon watches for changes
   npm test
   npm run lint
   ```

### Before Committing
```bash
# Test everything
make health-dev

# Run tests
cd frontend && npm test
cd ../backend && npm test

# Lint code
npm run lint

# Commit with descriptive message
git add .
git commit -m "feat: Add new feature"
git push origin feature/your-feature
```

### Pull Request Checklist
- [ ] All tests passing
- [ ] Code linted
- [ ] Updated documentation
- [ ] Feature branch naming: `feature/name` or `fix/name`
- [ ] PR title: "Add feature" or "Fix bug"
- [ ] Link related issues

---

## 📚 Additional Resources

| Topic | Link |
|-------|------|
| WSL Setup | [WSL_SETUP_GUIDE.md](./WSL_SETUP_GUIDE.md) |
| Frontend | [frontend/README.md](./frontend/README.md) |
| Backend | [backend/README.md](./backend/README.md) |
| Implementation Progress | [PROGRESS_SUMMARY.md](./PROGRESS_SUMMARY.md) |

## 🔗 Repositories

- **Frontend**: https://github.com/yourusername/mern-devops-frontend
- **Backend**: https://github.com/yourusername/mern-devops-backend
- **Infra**: https://github.com/yourusername/mern-devops-infra

---

## 📝 License

MIT License - See [LICENSE](LICENSE) file

---

## 👥 Support

- 📧 Email: your.email@example.com
- 💬 Issues: [GitHub Issues](https://github.com/yourusername/mern-devops-infra/issues)
- 📖 Discussions: [GitHub Discussions](https://github.com/yourusername/mern-devops-infra/discussions)

---

**Last Updated**: January 2024  
**Status**: ✅ Production Ready  
**Maintenance**: Active Development

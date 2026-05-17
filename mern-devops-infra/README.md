# MERN DevOps Infrastructure

> A production-grade MERN + DevOps platform with Docker Compose, monitoring, logging, and GitHub Actions CI/CD

## 📋 Project Structure

This is the **infrastructure orchestration repository** that coordinates the deployment of services across multiple environments. The current repository is built to support a full MERN stack deployment with separate frontend and backend services.

```
mern-devops-infra/          # This repository
├── frontend/               # React + Vite + Vitest (git submodule or service source)
├── backend/                # Node.js + Express + PostgreSQL (git submodule or service source)
├── nginx/                  # Reverse proxy configuration
├── monitoring/             # Prometheus + Grafana setup
├── scripts/                # Utility scripts (backup, restore, healthcheck)
├── environments/           # Environment-specific .env files
├── docker/                 # Docker helper assets and reference files
├── logs/                   # Mounted log directories for Nginx, Docker, backend
├── backups/                # Database backup output storage
├── .github/workflows/      # CI/CD workflow definitions
├── docker-compose.dev.yml  # Development Docker Compose
├── docker-compose.staging.yml
├── docker-compose.prod.yml
├── Makefile                # Convenience commands for start/stop/health/logs
├── README.md               # Project documentation
├── TODO.md                 # Current implementation task list
├── implementation-plan.md   # Requirements and roadmap summary
├── IMPLEMENTATION_PLAN_DETAILED.md # Detailed phase plan
└── PROGRESS_SUMMARY.md     # Current progress and status
```

### Folder and file overview

- `frontend/` - expected React app source. If missing, initialize submodules or add frontend source code here.
- `backend/` - expected Express API source. If missing, initialize submodules or add backend source code here.
- `nginx/` - reverse proxy configs for dev, staging and prod plus nginx global settings.
- `monitoring/` - Prometheus scrape rules, alerts, and Grafana provisioning.
- `scripts/` - operational scripts: backup, restore, health check.
- `environments/` - environment-specific `.env.*` values used by Docker Compose.
- `docker/` - placeholder for shared Docker tooling, registry scripts, or additional image definitions.
- `logs/` - host path for persistent service logs.
- `backups/` - output path for database exports created by `scripts/backup.sh`.
- `.github/workflows/` - GitHub Actions CI/CD workflows for frontend, backend, and infra.
- `Makefile` - task shortcuts for starting environments, viewing logs, and backups.

### Design patterns in use

- `Infrastructure as Code` - Docker Compose defines environment topology.
- `Environment separation` - dev/staging/prod each live in isolated networks and volumes.
- `Service isolation` - frontend, backend, database, nginx, monitoring all run as separate containers.
- `Observability` - health checks, Prometheus metrics, Grafana dashboards, logs.
- `Backup and recovery` - PostgreSQL backup and restore automation.
- `GitOps-ready` - infrastructure workflows and self-hosted deployment patterns.

## 🚀 Quick Start

### Prerequisites
- Docker Desktop with WSL Ubuntu integration
- Git
- Make (optional, but recommended)

### Clone with Submodules
```bash
git clone --recurse-submodules https://github.com/yourusername/mern-devops-infra.git
cd mern-devops-infra
```

If `frontend/` and `backend/` are not present, run:
```bash
git submodule update --init --recursive
```

If you are not using submodules, place your service sources under `./frontend` and `./backend` before running Docker Compose.

### Start Development Environment
```bash
# Using Make
make dev-up

# Or using Docker Compose directly
docker-compose -f docker-compose.dev.yml up -d
```

### Access Services
- **Frontend**: http://localhost:8436
- **Backend API**: http://localhost:6833
- **Nginx Proxy**: http://localhost:8080
- **Grafana**: http://localhost:3001 (admin/admin123)
- **Prometheus**: http://localhost:9090

## 📦 Environments

All three environments can run simultaneously:

### Development (dev)
```bash
make dev-up
```
- Frontend: http://localhost:8436
- Backend: http://localhost:6833
- PostgreSQL: localhost:9598
- Nginx: http://localhost:8080
- Grafana: http://localhost:3001

### Staging (staging)
```bash
make staging-up
```
- Frontend: http://localhost:8437
- Backend: http://localhost:6834
- PostgreSQL: localhost:9599
- Nginx: http://localhost:8081
- Grafana: http://localhost:3002

### Production (prod)
```bash
make prod-up
```
- Frontend: http://localhost:8438
- Backend: http://localhost:6835
- PostgreSQL: localhost:9600
- Nginx: http://localhost:8082
- Grafana: http://localhost:3003

## 🛠️ Available Make Commands

```bash
# Development
make dev-up              # Start development environment
make dev-down            # Stop development environment
make dev-logs            # View all logs
make dev-logs-backend    # View backend logs only

# Staging & Production
make staging-up          # Start staging
make prod-up             # Start production

# Health & Monitoring
make health-dev          # Check dev environment health
make health-staging      # Check staging environment health
make health-prod         # Check prod environment health

# Database
make backup-dev          # Backup dev database
make backup-staging      # Backup staging database
make backup-prod         # Backup prod database

# Utilities
make ps                  # List all containers
make clean-dev           # Remove dev containers & volumes
make all-up              # Start all environments
make all-down            # Stop all environments
make status              # Show container status

# Full help
make help                # Display all available commands
```

## 📊 Technology Stack

### Frontend
- React 18
- Vite (bundler)
- Vitest (testing)
- Axios (HTTP client)

### Backend
- Node.js 18
- Express.js (framework)
- PostgreSQL (database)
- Pino (logging)
- Jest & Supertest (testing)

### Infrastructure
- Docker & Docker Compose
- Nginx (reverse proxy)
- PostgreSQL (database)
- Prometheus (metrics)
- Grafana (dashboards)

### CI/CD
- GitHub Actions
- Self-hosted runners (WSL)

## 🏗️ Architecture

### Reverse Proxy Routing
```
┌─────────────────────────────────────┐
│         Nginx Reverse Proxy         │
│  (http://localhost:8080 - dev)      │
└─────────────────────────────────────┘
        ↓                         ↓
    /api/* →               /* →
    Backend                Frontend
  :5000                    :5173
```

### Services & Ports

| Service | Container Port | Dev Port | Staging Port | Prod Port |
|---------|---|---|---|---|
| Frontend | 5173 | 8436 | 8437 | 8438 |
| Backend | 5000 | 6833 | 6834 | 6835 |
| PostgreSQL | 5432 | 9598 | 9599 | 9600 |
| Nginx | 80 | 8080 | 8081 | 8082 |
| Prometheus | 9090 | 9090 | 9090 | 9091 |
| Grafana | 3000 | 3001 | 3002 | 3003 |

## 🔄 Docker Compose Configuration

Each environment has:
- **Separate project name** (mern-dev, mern-staging, mern-prod)
- **Isolated network** (bridge)
- **Named volumes** for persistent data
- **Health checks** for all services
- **Environment-specific configuration**

### Multi-Stage Builds
- Frontend: Node builder → Nginx production
- Backend: Node builder → Node production
- Reduces image size and security footprint

## 📝 Environment Configuration

All credentials and configuration are in `environments/`:

```
.env.dev       # Development credentials & URLs
.env.staging   # Staging credentials & URLs
.env.prod      # Production credentials & URLs (⚠️ Keep secure!)
```

**NEVER commit .env files with real production passwords!**

## 🔐 Secrets Management

Initially uses `.env` files. Future support planned for:
- GitHub Secrets
- Docker Secrets
- Kubernetes Secrets
- Cloud-specific secret managers

## 📊 Monitoring & Logging

### Prometheus
- Scrapes backend metrics endpoint
- Container metrics via cAdvisor
- 15s scrape interval
- Access: http://localhost:9090 (or 9091 for prod)

### Grafana
- Pre-configured Prometheus datasource
- Sample dashboards for:
  - Container metrics (CPU, memory, uptime)
  - Request counts and latency
  - Custom backend metrics
- Access: http://localhost:3001 (admin/admin123)

### Backend Logging
- Structured JSON logs via Pino
- Request ID tracking
- Configurable log levels (debug, info, warn, error)
- Logs saved to `logs/backend/`

### Nginx Logging
- Access logs: `logs/nginx/access.log`
- Error logs: `logs/nginx/error.log`
- Daily log rotation configured

## 💾 Database Backups

### Backup
```bash
make backup-dev        # Backup dev database
make backup-staging    # Backup staging database
make backup-prod       # Backup production database
```

### Restore
```bash
bash scripts/restore.sh dev ./backups/backup_dev_*.sql.gz
bash scripts/restore.sh staging ./backups/backup_staging_*.sql.gz
bash scripts/restore.sh prod ./backups/backup_prod_*.sql.gz
```

Backups are:
- Compressed with gzip
- Timestamped: `backup_${ENV}_YYYYMMDD_HHMMSS.sql.gz`
- Stored in `backups/`

## 🔄 Git Branching Strategy

All repositories follow Git Flow:

```
feature/* → dev → staging → main
```

### Branch Protection Rules (All Repos)
- **Protected branches**: main, staging, dev
- **Requirements**:
  - Pull request required
  - 1 approval required
  - Status checks must pass
  - Branches must be up to date
  - No direct pushes

## 🔗 Repository Links

- **Frontend**: https://github.com/yourusername/mern-devops-frontend
- **Backend**: https://github.com/yourusername/mern-devops-backend
- **Infra**: https://github.com/yourusername/mern-devops-infra (this repo)

## 🚦 Health Checks

All containers include health checks:

```bash
# Manual health check
make health-dev
```

Health checks validate:
- Frontend is responding
- Backend /health endpoint
- PostgreSQL connectivity
- Nginx routing
- Prometheus metrics collection
- Grafana API availability

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process on port
lsof -i :8080

# Kill process
kill -9 <PID>
```

### Container Won't Start
```bash
# Check logs
docker-compose -f docker-compose.dev.yml logs frontend

# Rebuild image
docker-compose -f docker-compose.dev.yml build --no-cache frontend
```

### Database Connection Error
```bash
# Verify database is ready
docker-compose -f docker-compose.dev.yml logs postgres

# Wait for healthcheck
docker ps
# Check STATUS column for "healthy"
```

### Network Issues
```bash
# Inspect network
docker network ls
docker network inspect mern-dev-network

# Clean up
make clean-dev
make dev-up
```

## 📚 Learning Path

1. **Understand Docker**: Read Dockerfile and docker-compose files
2. **Understand Nginx**: Review nginx configs in `nginx/conf.d/`
3. **Understand Monitoring**: Check Prometheus scrape config
4. **Run locally**: `make dev-up` and explore services
5. **Check health**: `make health-dev` to verify all services
6. **View logs**: `make dev-logs` to understand application flow
7. **Backup data**: `make backup-dev` to test disaster recovery

## 🎯 Key Files to Review

| File | Purpose |
|------|---------|
| `docker-compose.dev.yml` | Development environment definition |
| `nginx/nginx.conf` | Main Nginx configuration |
| `nginx/conf.d/*.conf` | Environment-specific Nginx configs |
| `monitoring/prometheus/prometheus.yml` | Metrics scraping config |
| `environments/.env.* ` | Environment credentials & URLs |
| `scripts/backup.sh` | Database backup automation |
| `Makefile` | Development command shortcuts |
| `TODO.md` | Current implementation task list |

## 🔐 Security Practices

### Currently Implemented
- Non-root containers (where applicable)
- Secrets in environment variables
- Health checks for service validation
- Volume permissions configured

### Future Improvements
- GitHub Secrets for sensitive values
- Docker Secrets for production
- Secret rotation strategy
- Network policies and firewalls
- SSL/TLS with Let's Encrypt
- API rate limiting

## 📈 Scaling Strategy

### Vertical Scaling
- Increase container resource limits
- Optimize database queries

### Horizontal Scaling (Future)
- Load balancer (Nginx upstream blocks)
- Multiple backend replicas
- Database connection pooling
- Cache layer (Redis)

### Kubernetes Migration (Future)
- All Docker configs ready for K8s
- Horizontal Pod Autoscaler
- Service discovery
- Persistent volumes

## 🌐 VPS Deployment Path

### Phase 1 (Current)
- Local Docker Compose development
- Three isolated environments

### Phase 2 (Next)
- VPS with Docker and docker-compose
- HTTPS via Let's Encrypt
- Domain configuration

### Phase 3 (Advanced)
- Kubernetes cluster
- Cloud provider (AWS, GCP, Azure)
- Terraform for IaC
- CI/CD to cloud

## ❓ FAQ

**Q: Can all three environments run at the same time?**
A: Yes! Each has separate container names, networks, and volumes.

**Q: How do I update the submodules?**
A: `git submodule update --remote` to pull latest commits from frontend/backend.

**Q: Where are my databases stored?**
A: Docker named volumes: `postgres_dev_data`, `postgres_staging_data`, `postgres_prod_data`

**Q: How do I reset an environment?**
A: `make clean-dev && make dev-up` - removes containers and volumes, then recreates.

**Q: Can I deploy this to AWS/GCP?**
A: Yes! The architecture is cloud-ready. See Scaling Strategy section.

## 📖 Additional Resources

- [Docker Documentation](https://docs.docker.com)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Prometheus Documentation](https://prometheus.io/docs/)
- [Grafana Documentation](https://grafana.com/docs/)

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes in frontend, backend, or infra repo
3. Push to your branch
4. Create Pull Request to `dev` branch
5. Wait for CI/CD approval

## 📜 License

This project is open source and available under the MIT License.

---

**Last Updated**: January 2024  
**Status**: ✅ In Development  
**Stability**: Stable for learning purposes

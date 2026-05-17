# Architecture & System Design

Complete architecture documentation for MERN DevOps Infrastructure.

## 📊 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Layer                             │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────────┐   │
│  │   Browser    │      │  Mobile App  │      │   API Client │   │
│  └──────┬───────┘      └──────┬───────┘      └──────┬───────┘   │
│         │                     │                      │            │
└─────────┼─────────────────────┼──────────────────────┼────────────┘
          │                     │                      │
          │                  HTTP/HTTPS                │
          │                     │                      │
          ▼                     ▼                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Nginx Reverse Proxy                           │
│  Port: 8080 (dev), 8081 (staging), 8082 (prod)                 │
│                                                                   │
│  • SSL/TLS Termination                                           │
│  • Request Routing (/ → frontend, /api → backend)               │
│  • Load Balancing (multiple backends if needed)                 │
│  • Gzip Compression                                              │
│  • Security Headers                                              │
│  • Static File Caching                                           │
│  • Health Check Endpoint                                         │
└───────┬──────────────────────────────────────────────┬───────────┘
        │                                              │
    HTTP/1.1                                      HTTP/1.1
        │                                              │
        ▼                                              ▼
┌──────────────────────────┐              ┌──────────────────────────┐
│   Frontend Service       │              │   Backend Service        │
│   (Nginx - Port 5173)    │              │   (Express - Port 5000)  │
│                          │              │                          │
│ • React 18              │              │ • Node.js 18            │
│ • Vite 5                │              │ • Express.js            │
│ • Single Page App       │              │ • Request Handler       │
│ • Asset Server          │              │ • Business Logic        │
│ • Hot Module Reload     │              │ • Health Check          │
│ • Production Build      │              │ • JSON Logging          │
│ • Error Boundaries      │              │ • Error Handling        │
│ • Responsive Design     │              │ • Middleware Stack      │
└──────────────┬───────────┘              └──────────┬───────────────┘
               │                                     │
               │                              TCP Connection Pool
               │                              (max 20, idle 30s)
               │                                     │
               │                                     ▼
               │                          ┌──────────────────────────┐
               │                          │  PostgreSQL Database     │
               │                          │  (Port 5432)             │
               │                          │                          │
               │                          │ • Connection Pool        │
               │                          │ • ACID Transactions      │
               │                          │ • Full Text Search       │
               │                          │ • Indexes (status, date) │
               │                          │ • Backup Ready           │
               │                          │ • Named Volumes          │
               └──────────────────────────┘
                          │
                          ▼
                ┌──────────────────────────┐
                │  PostgreSQL Data Store   │
                │  (Persistent Volume)     │
                │                          │
                │ • Tasks Table            │
                │ • Seed Data              │
                │ • Transaction Logs       │
                │ • Backup Files           │
                └──────────────────────────┘
```

## 🔍 Detailed Component Diagram

```
┌────────────────────────────────────────────────────────────────┐
│           MERN DevOps Infrastructure                            │
│           (Docker Compose Orchestration)                        │
└────────────────────────────────────────────────────────────────┘

Environment: Development
├─ Network: mern-dev-network (bridge)
├─ Prefix: mern-dev-*
│
├── Service 1: Frontend
│   ├─ Image: mern-frontend:dev (Node 18 + Vite)
│   ├─ Port: 5173 → 8436
│   ├─ Volumes: ./frontend:/app
│   ├─ Environment: VITE_API_URL=http://localhost:8080/api
│   ├─ Health: curl http://localhost:5173/health
│   └─ Deps: [postgres, nginx]
│
├── Service 2: Backend
│   ├─ Image: mern-backend:dev (Node 18 + Express)
│   ├─ Port: 5000 → 6833
│   ├─ Volumes: ./backend:/app
│   ├─ Environment:
│   │   ├─ DATABASE_URL=postgres://user:pass@postgres:5432/mern_dev
│   │   ├─ NODE_ENV=development
│   │   ├─ LOG_LEVEL=debug
│   │   └─ PORT=5000
│   ├─ Health: curl http://localhost:5000/health
│   └─ Deps: [postgres]
│
├── Service 3: PostgreSQL
│   ├─ Image: postgres:15-alpine
│   ├─ Port: 5432 → 9598
│   ├─ Volumes: postgres_dev_data:/var/lib/postgresql/data
│   ├─ Environment:
│   │   ├─ POSTGRES_USER=devuser
│   │   ├─ POSTGRES_PASSWORD=devpass
│   │   └─ POSTGRES_DB=mern_dev
│   ├─ Health: pg_isready
│   └─ Init: migrations/*.sql auto-executed
│
├── Service 4: Nginx
│   ├─ Image: nginx:alpine
│   ├─ Port: 80 → 8080
│   ├─ Volumes:
│   │   ├─ ./nginx/conf.d/dev.conf:/etc/nginx/conf.d/default.conf:ro
│   │   └─ logs/nginx:/var/log/nginx
│   ├─ Health: curl http://localhost/health
│   └─ Routes:
│       ├─ / → frontend:5173
│       └─ /api → backend:5000
│
├── Service 5: Prometheus
│   ├─ Image: prom/prometheus:latest
│   ├─ Port: 9090 → 9090
│   ├─ Volumes:
│   │   ├─ ./monitoring/prometheus/prometheus.yml:/etc/prometheus/prometheus.yml:ro
│   │   └─ prometheus_dev_data:/prometheus
│   ├─ Command: --config.file=/etc/prometheus/prometheus.yml
│   ├─ Scrape Jobs:
│   │   ├─ backend:5000/metrics
│   │   ├─ cadvisor:8080
│   │   └─ prometheus:9090 (self-monitoring)
│   └─ Retention: 15 days
│
├── Service 6: Grafana
│   ├─ Image: grafana/grafana:latest
│   ├─ Port: 3000 → 3001
│   ├─ Volumes:
│   │   ├─ ./monitoring/grafana/provisioning:/etc/grafana/provisioning:ro
│   │   └─ grafana_dev_data:/var/lib/grafana
│   ├─ Environment:
│   │   ├─ GF_SECURITY_ADMIN_PASSWORD=admin123
│   │   ├─ GF_INSTALL_PLUGINS=...
│   │   └─ GF_USERS_ALLOW_SIGN_UP=false
│   ├─ Dashboards:
│   │   ├─ Backend Monitoring (custom)
│   │   └─ Infrastructure Monitoring (custom)
│   └─ Datasources: Prometheus (pre-configured)
│
└── Service 7: cAdvisor
    ├─ Image: gcr.io/cadvisor/cadvisor:latest
    ├─ Port: 8080
    ├─ Volumes:
    │   ├─ /:/rootfs:ro
    │   ├─ /var/run:/var/run:rw
    │   ├─ /sys:/sys:ro
    │   └─ /var/lib/docker/:/var/lib/docker:ro
    ├─ Privileged: true
    └─ Scrape: container metrics
```

## 🔄 Data Flow Diagram

```
User Request Flow:
─────────────────

1. Browser Makes Request
   └─► GET http://localhost:8080/api/tasks

2. Request hits Nginx
   └─► Receives on port 8080
   └─► Parses request
   └─► Routes to backend (upstream)

3. Request forwarded to Backend
   └─► Express receives on port 5000
   └─► Middleware processes:
       ├─► CORS headers
       ├─► JSON parsing
       └─► Request logging (Pino)

4. Route Handler Executes
   └─► /tasks GET route
   └─► Calls taskController.getTasks()

5. Database Query
   └─► SELECT * FROM tasks
   └─► Connection from pool
   └─► Query execution
   └─► Results returned

6. Response Processing
   └─► JSON serialization
   └─► Status code 200
   └─► Content-Type: application/json

7. Response to Client
   └─► Nginx forwards response
   └─► Browser receives data
   └─► React updates UI


Logging & Monitoring Flow:
──────────────────────────

Application Log Entry (Backend)
   └─► Created by Pino logger
   └─► JSON structure:
       ├─► timestamp
       ├─► level (info/warn/error)
       ├─► request id
       ├─► user info
       └─► message

Log Output
   └─► Stdout (Docker captured)
   └─► logs/backend/*.log (volume mounted)

Metrics Collection:
   └─► Backend exposes /metrics (Prometheus format)
   └─► Prometheus scrapes every 15s
   └─► Stores in prometheus_data volume
   └─► Time series storage (max 15 days)

Grafana Visualization:
   └─► Query Prometheus datasource
   └─► Display on dashboards
   └─► Real-time graphs
   └─► Alerts (if configured)


Deployment Flow:
────────────────

Local Development:
   ├─► Git changes
   ├─► Push to dev branch
   ├─► GitHub Actions triggers (if webhook)
   ├─► Tests run in CI
   ├─► Status check passes
   └─► PR merged

Staging Deployment:
   ├─► Merge to staging branch
   ├─► Actions runs deployment workflow
   ├─► Docker compose validate
   ├─► Services pulled/built
   ├─► docker-compose up
   └─► Health checks verify

Production Deployment:
   ├─► Merge to main branch
   ├─► Actions runs full pipeline
   ├─► Build images
   ├─► Push to registry (optional)
   ├─► docker-compose pull (latest)
   ├─► docker-compose up (prod)
   └─► Smoke tests verify
```

## 🗃️ Database Schema

```
┌────────────────────────────────────┐
│          TASKS TABLE               │
├────────────────────────────────────┤
│ id          │ SERIAL PRIMARY KEY   │
├─────────────┼──────────────────────┤
│ title       │ VARCHAR(255) NOT NULL│
│ description │ TEXT                 │
│ status      │ VARCHAR(50)          │
│             │ DEFAULT: 'pending'   │
│             │ VALUES:              │
│             │ - 'pending'          │
│             │ - 'in_progress'      │
│             │ - 'completed'        │
├─────────────┼──────────────────────┤
│ created_at  │ TIMESTAMP            │
│             │ DEFAULT: NOW()       │
├─────────────┼──────────────────────┤
│ updated_at  │ TIMESTAMP            │
│             │ DEFAULT: NOW()       │
└────────────────────────────────────┘

Indexes:
  • idx_tasks_status: ON (status)
    └─► Optimize filtering by status

  • idx_tasks_created_at: ON (created_at DESC)
    └─► Optimize sorting by creation date

Relationships:
  • None (single table, no foreign keys)
  • Designed for extensibility
```

## 🌐 Network Architecture

```
Host Network (Docker Bridge):
─────────────────────────────

┌─────────────────────────────────────────────────────────────┐
│                  Docker Host (WSL Ubuntu)                    │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │    Docker Bridge Network: mern-dev-network           │   │
│  │    Subnet: 172.18.0.0/16                             │   │
│  │                                                        │   │
│  │  ┌──────────────┐  ┌──────────────┐                   │   │
│  │  │   Nginx      │  │  Frontend    │                   │   │
│  │  │ 172.18.0.2   │  │ 172.18.0.3   │                   │   │
│  │  └──────────────┘  └──────────────┘                   │   │
│  │  ┌──────────────┐  ┌──────────────┐                   │   │
│  │  │   Backend    │  │  PostgreSQL  │                   │   │
│  │  │ 172.18.0.4   │  │ 172.18.0.5   │                   │   │
│  │  └──────────────┘  └──────────────┘                   │   │
│  │  ┌──────────────┐  ┌──────────────┐                   │   │
│  │  │ Prometheus   │  │   Grafana    │                   │   │
│  │  │ 172.18.0.6   │  │ 172.18.0.7   │                   │   │
│  │  └──────────────┘  └──────────────┘                   │   │
│  │                                                        │   │
│  │  DNS Resolution:                                       │   │
│  │  • nginx → resolves to 172.18.0.2                    │   │
│  │  • frontend → resolves to 172.18.0.3                 │   │
│  │  • backend → resolves to 172.18.0.4                  │   │
│  │  • postgres → resolves to 172.18.0.5                 │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ▲                                   │
└───────────────────────────┼───────────────────────────────────┘
                            │
                    Port Mapping (Host)
                            │
           ┌────────────────┼────────────────┐
           │                │                │
        8080:80          6833:5000       9598:5432
        │                │                │
    ▼                    ▼                ▼
Host: localhost:8080  localhost:6833  localhost:9598
      (Nginx)         (Backend)       (PostgreSQL)
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│           Security Layers                                │
└─────────────────────────────────────────────────────────┘

Layer 1: Network Security
────────────────────────
  ├─► Isolated Docker networks (dev/staging/prod)
  ├─► No public ports exposed except Nginx
  ├─► Internal DNS resolution
  ├─► Private IP addresses (172.18.x.x)
  └─► No inter-environment communication

Layer 2: Application Security
──────────────────────────────
  ├─► CORS headers (configured)
  ├─► CSRF protection ready (token-based)
  ├─► Input validation (in backend)
  ├─► SQL parameterized queries (prevents injection)
  ├─► Error handling (no sensitive data in errors)
  ├─► Rate limiting ready (middleware can be added)
  └─► Authentication ready (scaffolding for JWT)

Layer 3: Data Security
──────────────────────
  ├─► Database credentials in .env (not in code)
  ├─► Encrypted volumes option (Docker)
  ├─► Backup encryption (on restore)
  ├─► Connection SSL ready (pg supports SSL)
  └─► Audit logging via Pino

Layer 4: Infrastructure Security
─────────────────────────────────
  ├─► Non-root container users (nodejs:nodejs)
  ├─► Read-only filesystems (where possible)
  ├─► Health checks (service verification)
  ├─► Resource limits (memory, CPU)
  ├─► Container restart policies
  └─► Log aggregation (Pino + stdout)

Layer 5: CI/CD Security
───────────────────────
  ├─► Branch protection (2 reviews required)
  ├─► GitHub secrets management
  ├─► Status checks enforced
  ├─► Pull request reviews
  ├─► Code ownership (CODEOWNERS)
  └─► Signed commits option
```

## 📈 Scaling Architecture

```
Current Architecture (Single Instance):
──────────────────────────────────────

┌──────────────┐
│   Nginx      │
└──────┬───────┘
       │
       ├──► Frontend (1x)
       │
       └──► Backend (1x)
              │
              └──► PostgreSQL (1x)

Scaling Options:

Option 1: Kubernetes (Long-term)
─────────────────────────────────
  ├─► Docker images ready
  ├─► Multi-container architecture
  ├─► Stateless services (frontend, backend)
  ├─► Persistent volume claims (PostgreSQL)
  ├─► Horizontal Pod Autoscaling (HPA)
  ├─► Service discovery (Kubernetes DNS)
  └─► Load balancing (built-in)

Option 2: Docker Swarm (Medium-term)
────────────────────────────────────
  ├─► Multi-node clustering
  ├─► Service replication: backend=3, frontend=2
  ├─► Load balancing
  ├─► Rolling updates
  └─► Overlay networks

Option 3: Multiple Instances (Current)
──────────────────────────────────────
  ├─► Run multiple docker-compose (different ports)
  ├─► Manual load balancing
  ├─► Separate databases (or replication)
  └─► Health monitoring

Database Scaling:
────────────────
  • Read Replicas: Secondary PostgreSQL for reads
  • Connection Pooling: pgBouncer (already configured)
  • Sharding: Partition tasks by status/date
  • Caching: Redis layer (optional future)
```

## 📊 Monitoring Architecture

```
┌─────────────────────────────────────┐
│    Monitoring & Observability        │
└─────────────────────────────────────┘

┌─────────────────────────────────┐
│  Data Collection Layer          │
├─────────────────────────────────┤
│                                 │
│  Backend Application:           │
│  • /metrics endpoint            │
│  • Prometheus format            │
│  • Custom metrics (tasks, etc)  │
│                                 │
│  Container Metrics:             │
│  • cAdvisor (container.io)     │
│  • CPU, Memory, Network I/O    │
│  • Uptime, restarts            │
│                                 │
│  System Metrics:                │
│  • Prometheus self-metrics      │
│  • Scrape success/failure       │
│                                 │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Prometheus Time-Series DB      │
├─────────────────────────────────┤
│                                 │
│  • 15-day retention             │
│  • ~30-second scrape interval   │
│  • Compressed TSDB storage      │
│  • PromQL query language        │
│  • Recording rules (optional)   │
│                                 │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Grafana Visualization          │
├─────────────────────────────────┤
│                                 │
│  Dashboard 1: Backend           │
│  • Service status               │
│  • Request rates                │
│  • Response times (p95, p99)    │
│  • Error rates                  │
│                                 │
│  Dashboard 2: Infrastructure    │
│  • CPU usage per container      │
│  • Memory usage per container   │
│  • Network I/O per container    │
│  • Container uptime             │
│                                 │
│  Features:                      │
│  • 30s auto-refresh             │
│  • Threshold-based colors       │
│  • Annotations support          │
│  • Alert definitions (optional) │
│                                 │
└─────────────────────────────────┘

Metrics & KPIs Tracked:
──────────────────────

Performance:
  • http_requests_total (rate)
  • http_request_duration_seconds (percentiles)
  • Task creation/update/delete latency
  • Database query duration

Availability:
  • up{job="backend"} (service status)
  • Container restarts
  • Health check failures
  • Uptime percentage

Resource Usage:
  • container_cpu_usage_seconds_total
  • container_memory_usage_bytes
  • container_network_receive_bytes_total
  • container_network_transmit_bytes_total

Application Health:
  • Active database connections
  • Connection pool utilization
  • Error rates by endpoint
  • Success rates
```

---

## 🎯 Key Design Principles

1. **Isolation**: Three separate environments (dev/staging/prod)
2. **Immutability**: Container images are immutable, config via env vars
3. **Health First**: Every service has health checks
4. **Observability**: Comprehensive logging and metrics
5. **Scalability**: Stateless services support horizontal scaling
6. **Reliability**: Restart policies and health checks
7. **Security**: Minimal exposure, environment-based secrets
8. **Reproducibility**: Infrastructure as Code (docker-compose)

---

**Last Updated**: January 2024  
**Version**: 1.0  
**Audience**: DevOps, Backend, Infrastructure Teams

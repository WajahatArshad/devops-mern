
1. mern-devops-frontend
2. mern-devops-backend
3. mern-devops-infra

Use Git submodules inside the infra repository.

Structure:

mern-devops-infra/
├── frontend/    # git submodule
├── backend/     # git submodule
├── nginx/
├── monitoring/
├── scripts/
├── environments/
├── docker/
├── logs/
├── backups/
├── .github/workflows/
├── docker-compose.dev.yml
├── docker-compose.staging.yml
├── docker-compose.prod.yml
└── README.md

---

# FRONTEND REQUIREMENTS

Repository:
mern-devops-frontend

Stack:

* React
* Vite
* Vitest

Requirements:

* simple Todo CRUD UI
* API integration with backend
* health page
* Dockerfile
* Dockerfile.dev
* nginx production serving
* environment-specific configuration
* unit tests using Vitest

Internal container port:
5173

External ports:

* dev → 8436
* staging → 8437
* production → 8438

---

# BACKEND REQUIREMENTS

Repository:
mern-devops-backend

Stack:

* Node.js
* Express.js
* PostgreSQL
* Raw SQL
* Jest
* Supertest

Requirements:

* CRUD REST API for tasks
* health check endpoint
* structured logging
* PostgreSQL connection pooling
* raw SQL queries
* environment-based configuration
* Dockerfile
* Dockerfile.dev

Internal container port:
5000

External ports:

* dev → 6833
* staging → 6834
* production → 6835

API endpoints:
GET /health
GET /tasks
POST /tasks
PUT /tasks/:id
DELETE /tasks/:id

---

# DATABASE REQUIREMENTS

Use PostgreSQL.

Internal container port:
5432

External ports:

* dev → 9598
* staging → 9599
* production → 9600

Database requirements:

* initialization SQL scripts
* migrations folder
* seed data
* health checks
* persistent Docker volumes

Create raw SQL schema for:

tasks

* id
* title
* description
* status
* created_at
* updated_at

---

# NGINX REVERSE PROXY

Use nginx container.

Requirements:

* reverse proxy
* API routing
* static frontend serving
* health check routes
* gzip compression
* access logs
* error logs
* SSL-ready configuration

Routing:

* / → frontend
* /api → backend

External nginx ports:

* dev → 8080
* staging → 8081
* production → 8082

---

# DOCKER REQUIREMENTS

Use Docker Desktop with WSL Ubuntu integration.

Requirements:

* multi-stage Docker builds
* optimized image layers
* non-root containers
* Docker health checks
* restart policies
* named volumes
* bridge networking
* environment isolation
* separate compose files per environment

Compose project names:

* mern-dev
* mern-staging
* mern-prod

All environments should run simultaneously.

---

# ENVIRONMENT FILES

Create:
.env.dev
.env.staging
.env.prod

Use Docker Compose env_file directive.

Include:

* database credentials
* API URLs
* environment names
* deployment target
* frontend URLs
* backend URLs

---

# BRANCH STRATEGY

Each repository must contain:

* main
* staging
* dev

Protected branches:

* main
* staging
* dev

Rules:

* no direct pushes
* PR-only merges
* required approvals
* required status checks
* branch deletion protection

Git flow:
feature/* → dev → staging → main

---

# CI/CD REQUIREMENTS

Use GitHub Actions.

Use self-hosted runner inside WSL Ubuntu.

Add deployment toggle:

DEPLOY_TARGET=local

Future support:
DEPLOY_TARGET=remote

Separate workflows:

Frontend repo:

* lint
* Vitest
* Docker image build

Backend repo:

* lint
* Jest
* Supertest
* Docker image build

Infra repo:

* deployment orchestration
* docker compose deployment
* health verification

Deployments should remain running after pipeline execution.

Use:
docker compose up -d

---

# HEALTH CHECKS

Add health checks for:

* frontend
* backend
* postgres
* nginx

Backend:
GET /health

Docker healthcheck instructions for all containers.

---

# MONITORING (VERY IMPORTANT)

Add monitoring stack.

Use:

* Prometheus
* Grafana

Requirements:

* container metrics
* CPU usage
* memory usage
* uptime
* request counts
* Docker metrics
* backend metrics endpoint

Create:
monitoring/
├── prometheus/
├── grafana/
└── dashboards/

Add Prometheus scraping configuration.

Expose monitoring ports:

* Prometheus → 9090
* Grafana → 3001

Add sample Grafana dashboard setup.

Include monitoring setup in README.

---

# LOGGING STRATEGY

Add centralized logging.

Requirements:

Backend:

* structured JSON logs
* request logging
* error logging

Nginx:

* access logs
* error logs

Docker:

* docker logs integration

Create:
logs/
├── nginx/
├── backend/
└── docker/

Use:

* Winston or Pino for backend logs

Later-ready architecture for:

* ELK stack
* Loki
* Grafana logs

Explain:
logs → metrics → monitoring → alerting

Include logging explanation in README.

---

# DATABASE BACKUPS (VERY IMPORTANT)

Add PostgreSQL backup and restore scripts.

Create:

scripts/
├── backup.sh
├── restore.sh

Requirements:

* automated pg_dump
* pg_restore support
* timestamped backup files
* backup directory creation
* environment support

Create:
backups/

Scripts should support:

* dev
* staging
* prod

Include commands:
pg_dump
pg_restore

Add backup/restore documentation in README.

---

# SECRETS MANAGEMENT

Initially use:
.env files

But structure project for future secrets management.

Document:

* GitHub Secrets
* Docker Secrets
* environment injection
* secret rotation basics

Use GitHub Secrets for:

* database credentials
* deployment variables
* environment configs

README should explain:

* why secrets matter
* how to avoid hardcoding credentials
* future migration to secret managers

---

# TESTING REQUIREMENTS

Frontend:

* Vitest
* component render tests
* API service tests

Backend:

* Jest
* Supertest
* CRUD endpoint tests
* health endpoint tests
* database connection tests

No E2E tests for now.

---

# WSL UBUNTU REQUIREMENTS

Include exact setup instructions for:

* Docker Desktop WSL integration
* Git installation
* SSH setup
* GitHub SSH keys
* self-hosted GitHub Actions runner
* Docker verification

Commands:
docker ps
docker compose version

Node.js should remain inside containers only.

---

# README REQUIREMENTS

Create production-grade README.

Include:

* architecture diagrams
* repository explanation
* branch strategy
* CI/CD explanation
* Docker explanation
* monitoring setup
* logging setup
* backup/restore guide
* WSL setup
* GitHub Actions setup
* self-hosted runner setup
* branch protection setup
* troubleshooting
* scaling strategy
* VPS migration strategy
* HTTPS future setup
* security practices
* Docker cleanup
* rollback concepts
* observability explanation

README should be interview-ready and production-oriented.

---

# FUTURE-READY DESIGN

Structure project for future:

* VPS deployment
* HTTPS via Let's Encrypt
* Kubernetes migration
* Terraform integration
* centralized logging
* cloud deployment

---

## CURRENT GAP ANALYSIS

The infrastructure repository contains the orchestration and monitoring assets, but the following areas still need completion in this workspace:

* `frontend/` and `backend/` service directories are currently not present. These should be initialized as Git submodules or populated with the service source code.
* `docker/` exists as a placeholder and is ready for shared Docker tooling, registry integration, or auxiliary image definitions.
* `docker-compose.*.yml` currently define service values inline; using the existing `environments/.env.*` files improves consistency and environment isolation.
* The infra and monitoring stack is ready, but the actual frontend/backend application implementations are required before a full end-to-end run.

### Next implementation steps

1. Initialize or add `frontend/` and `backend/` service source code.
2. Complete React/Vite frontend with Todo CRUD, health page, and Vitest tests.
3. Complete Express/PostgreSQL backend with raw SQL CRUD API, health metrics, and Jest/Supertest tests.
4. Add database migrations, seed data, and backup/restore validation.
5. Tie the full solution together with Docker Compose and health checks for all environments.


Keep architecture modular and scalable.

---

# OVERALL GOAL

The project should look like:

* a real production-ready DevOps platform
* not a beginner MERN CRUD tutorial

The implementation should prioritize:

* infrastructure quality
* deployment workflows
* operational maturity
* DevOps best practices
* production engineering patterns

This prompt is already strong enough to generate a complete enterprise-style MERN + DevOps learning platform.


Yes. Your current project is already stronger than what most MERN developers show in interviews, but there are a few high-impact additions that would significantly improve your DevOps profile and make the project feel production-grade.

Focus on these areas in priority order.

---

# 1. Container Image Registry (VERY IMPORTANT)

Right now:

```text id="7n5oyf"
build locally → deploy locally
```

Add later:

```text id="f0h0lm"
build → push Docker image → pull image → deploy
```

Use:

* [Docker Hub](https://hub.docker.com?utm_source=chatgpt.com)
  OR
* [GitHub Container Registry](https://ghcr.io?utm_source=chatgpt.com)

Why this matters:

* real CI/CD pipelines rarely deploy from source
* they deploy immutable Docker images
* interviewers expect this knowledge

You should eventually know:

```bash id="6n0z07"
docker build
docker tag
docker push
docker pull
```

This is one of the biggest DevOps differentiators.

---

# 2. Add Monitoring (HIGH VALUE)

Most MERN projects stop at Docker.

Add:

* container monitoring
* metrics
* logs

Recommended stack later:

* [Prometheus](https://prometheus.io?utm_source=chatgpt.com)
* [Grafana](https://grafana.com?utm_source=chatgpt.com)

Even basic metrics impress interviewers:

* container CPU
* memory
* uptime
* request counts

This immediately makes your project look infrastructure-focused instead of tutorial-level.

---

# 3. Logging Strategy

Add centralized logging.

At minimum:

* structured backend logs
* nginx access logs
* docker logs

Later:

* ELK stack
* Loki
* Grafana logs

Interviewers love when candidates understand:

```text id="u0v7ow"
logs → metrics → monitoring → alerting
```

---

# 4. Secrets Management

Right now:

```text id="gtm52x"
.env files
```

That is fine initially.

But later learn:

* GitHub Secrets
* Docker Secrets
* environment injection
* secret rotation basics

Very common interview topic.

---

# 5. Learn Linux Properly (EXTREMELY IMPORTANT)

This is probably the highest ROI skill.

Most MERN developers are weak in Linux.

Focus on:

* permissions
* processes
* services
* networking
* ports
* SSH
* logs
* systemd
* file ownership

Commands you should know comfortably:

```bash id="cl3v5o"
ps
top
htop
netstat
ss
curl
wget
chmod
chown
journalctl
systemctl
grep
tail
less
find
```

This matters more than another React project.

---

# 6. Reverse Proxy Knowledge

You already chose nginx.

Good.

Learn:

* proxy_pass
* upstreams
* load balancing
* rate limiting
* gzip compression
* caching
* SSL termination

This is very interview-relevant.

Official docs:
[NGINX Documentation](https://nginx.org/en/docs/?utm_source=chatgpt.com)

---

# 7. Add Makefile (Highly Recommended)

This makes your project feel professional.

Example:

```makefile id="wraggo"
make dev-up
make dev-down
make logs
make test
make rebuild
```

Interviewers notice this immediately.

---

# 8. Add Database Backups

Very important DevOps skill.

Learn:

```bash id="9xh6o5"
pg_dump
pg_restore
```

Add scripts:

```text id="qk9qrd"
scripts/backup.sh
scripts/restore.sh
```

This makes your project operationally mature.

---

# 9. Learn CI/CD Concepts Deeply

Don’t just copy YAML.

Understand:

* runners
* artifacts
* caching
* environments
* approvals
* matrix builds
* deployment strategies

Interviewers often ask:

> “Explain your CI/CD pipeline.”

You should be able to explain:

```text id="0qk8w0"
PR → CI → tests → image build → deployment → health check
```

clearly.

---

# 10. Add Health Checks Everywhere

You already planned backend health checks.

Also add:

* nginx health check
* postgres readiness check
* docker healthcheck

This is very production-oriented.

---

# 11. Learn Docker Deeply

Most people only know:

```bash id="0v6qpe"
docker compose up
```

You should know:

* layers
* caching
* volumes
* bind mounts
* bridge networks
* image optimization
* multi-stage builds
* ENTRYPOINT vs CMD
* container lifecycle

This is critical.

Official docs:
[Docker Documentation](https://docs.docker.com?utm_source=chatgpt.com)

---

# 12. Future Upgrade Path (Excellent for Interviews)

After your current project:

## Phase 2

Add:

* Docker registry
* HTTPS
* monitoring
* backups

---

## Phase 3

Learn:

* [Kubernetes](https://kubernetes.io?utm_source=chatgpt.com)
* Helm
* ingress
* deployments
* services
* configmaps
* secrets

---

## Phase 4

Infrastructure as Code:

* [Terraform](https://www.terraform.io?utm_source=chatgpt.com)
* Ansible

This progression is extremely strong for DevOps-oriented MERN engineers.

---

# 13. Showcase Strategy (VERY IMPORTANT)

Do NOT just show code.

Your README should showcase:

* architecture diagrams
* CI/CD screenshots
* deployment flow
* Docker screenshots
* GitHub Actions screenshots
* branch protections
* health checks
* monitoring screenshots later

This matters enormously.

Recruiters often never run the project.

They evaluate:

```text id="4p9w0g"
documentation quality
architecture quality
deployment maturity
```

---

# 14. Most Important Interview Skill

Be able to explain:

* WHY you chose something
* tradeoffs
* alternatives

Example:

> Why separate infra repo?

Good answer:

```text id="vjlwmv"
Separation of concerns, independent infrastructure evolution,
easier future Kubernetes/Terraform migration,
cleaner CI/CD ownership.
```

That impresses interviewers much more than memorized commands.

---

# 15. Biggest Mistake To Avoid

Do NOT try learning:

* Kubernetes
* Terraform
* Jenkins
* AWS
* monitoring
* Helm
* ArgoCD

all at once.

Master this stack first:

```text id="20r65f"
Linux
Git
Docker
Nginx
GitHub Actions
Docker Compose
Postgres
```

This foundation is what strong DevOps engineers actually rely on daily.

---

Your current roadmap is already very strong for:

* MERN + DevOps internships
* junior DevOps roles
* platform engineering entry roles
* full-stack deployment engineering
* backend infrastructure positions

You are building something much closer to real production engineering than typical portfolio projects.





1. Branch protection & branching strategy across all 3 repos

Yes — all three repositories should have the exact same branch structure and protection rules.

Repositories:

* `mern-devops-frontend`
* `mern-devops-backend`
* `mern-devops-infra`

Each repo should contain:

```text id="ngsl3r"
main
staging
dev
```

And:

* direct push disabled
* PR-only merges
* required status checks
* required approvals
* branch deletion protection

This is the correct enterprise-style DevOps setup.

The infra repo should NOT be the only orchestrator of branch strategy.

Reason:

* frontend/backend are independently deployable services
* each service should own its CI pipeline
* infra coordinates deployment

This mirrors real-world microservice architecture.

---

2. CI/CD workflows distribution

Yes — use separate workflows.

This is the correct architecture.

# Frontend Repo

Workflow responsibilities:

* install dependencies
* lint
* Vitest
* build app
* build Docker image
* optionally push image later

---

# Backend Repo

Workflow responsibilities:

* install dependencies
* Jest tests
* Supertest integration tests
* build app
* build Docker image

---

# Infra Repo

Workflow responsibilities:

* pull latest submodule commits
* docker compose deployment
* environment orchestration
* health verification
* rollback logic later

This is the professional DevOps approach.

Do NOT use one giant unified workflow.

Reason:

* poor scalability
* poor separation of concerns
* harder debugging
* not microservice-oriented

Your current design is correct.

---

3. Simulating deployments on WSL

Services should remain running after deployment.

Use:

```text id="l1jv8j"
docker compose up -d
```

NOT teardown after CI.

Reason:

* you want deployment simulation
* you want to manually verify
* you want persistent environments
* you want real DevOps learning

You should be able to:

* open browser
* inspect logs
* restart containers
* exec into containers
* inspect Docker networks
* inspect volumes

This is much closer to real infrastructure.

---

4. Testing depth

For this DevOps-focused project:

Use:

* basic unit testing
* basic integration testing

That is enough.

Do NOT add E2E tests right now.

Recommended scope:

# Frontend

* component render test
* API service test

# Backend

* health endpoint test
* CRUD endpoint tests
* database connection test

Reason:

* focus remains on infrastructure
* avoids unnecessary complexity
* faster CI pipelines

You can add:

* Playwright
* Cypress

later as Phase 2.

---

5. Git submodule setup

Yes — exactly that.

The infra repository should contain:

```text id="hhm0r7"
frontend/
backend/
```

as Git submodules.

And:

```yaml id="9jsikd"
docker-compose.*.yml
```

will build from:

```text id="ud8kl9"
./frontend
./backend
```

This is the correct DevOps architecture.

It teaches:

* infra orchestration
* service version pinning
* deployment coordination
* repository decoupling

Very good approach.

---

6. WSL environment requirements

Yes — include exact setup steps.

Very important.

The README should include:

# Docker Desktop + WSL integration

Including:

```text id="ffkv9p"
Docker Desktop
→ Settings
→ Resources
→ WSL Integration
→ Enable Ubuntu
```

---

# Verify Docker inside WSL

Commands:

```bash id="r7xjlwm"
docker ps
docker compose version
```

---

# Install Git inside WSL

Commands:

```bash id="4lnnwm"
sudo apt update
sudo apt install git -y
```

---

# GitHub SSH setup

* SSH key generation
* GitHub SSH registration

---

# Self-hosted runner setup

Very important.

Include:

* download runner
* configure runner
* start runner
* persistent runner service

This is critical DevOps knowledge.

---

Node.js should remain inside containers only.

Correct approach.

---

7. .env files per environment

Yes — exactly that.

Use:

```text id="3m6d3z"
.env.dev
.env.staging
.env.prod
```

And:

```yaml id="ow2b7s"
env_file:
  - .env.dev
```

inside compose files.

Environment differences:

* ports
* database names
* API URLs
* deployment target
* environment variables

This is the correct pattern.

---

8. Port mapping – all environments running at once

Yes — absolutely correct.

All environments should run simultaneously.

Use distinct compose project names:

```text id="1m5yjr"
mern-dev
mern-staging
mern-prod
```

This avoids:

* network collisions
* volume collisions
* container name collisions

This is exactly how multi-environment local infrastructure should work.

Excellent design choice.

---

Your architecture is now fully aligned with:

* real-world DevOps workflows
* scalable infrastructure patterns
* future VPS migration
* future Kubernetes migration
* professional CI/CD separation
* production-grade repository organization

The design is solid.
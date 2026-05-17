# MERN DevOps Infrastructure - Task List

## Phase 1: Infrastructure Foundation
- [x] Create root infrastructure repository
- [x] Add Docker Compose files for dev, staging, prod
- [x] Add Nginx reverse proxy configuration
- [x] Add monitoring assets for Prometheus and Grafana
- [x] Add backup and restore scripts
- [x] Add health check script
- [x] Initialize or add `frontend/` service source code
- [x] Initialize or add `backend/` service source code
- [ ] Populate `docker/` with shared Docker helper assets
- [ ] Confirm GitHub Actions workflows and self-hosted runner instructions

## Phase 2: Frontend Implementation
- [ ] Add React + Vite app in `frontend/`
- [ ] Implement Todo CRUD UI with API integration
- [ ] Add health page and status monitoring
- [ ] Add environment-based configuration
- [ ] Add Vitest unit tests
- [ ] Add `Dockerfile` and `Dockerfile.dev`

## Phase 3: Backend Implementation
- [ ] Add Express.js API in `backend/`
- [ ] Add PostgreSQL connection pooling and raw SQL queries
- [ ] Implement REST endpoints: `/health`, `/tasks`, `/tasks/:id`
- [ ] Add structured JSON logging with Pino or Winston
- [ ] Add Jest and Supertest tests
- [ ] Add `Dockerfile` and `Dockerfile.dev`

## Phase 4: Database & Persistence
- [ ] Add SQL migrations in `backend/migrations/`
- [ ] Add seed data and initialization scripts
- [ ] Validate database health checks and backup/restore flow
- [ ] Ensure persistent PostgreSQL volumes for each environment

## Phase 5: Run & Validate
- [ ] Verify `docker-compose.dev.yml` with `env_file` support
- [ ] Validate `docker-compose.staging.yml` and `docker-compose.prod.yml`
- [ ] Run `make dev-up` and `make health-dev`
- [ ] Verify monitoring with Grafana and Prometheus
- [ ] Document any gaps in `README.md`

## Notes
- `frontend/` and `backend/` are currently expected as service sources. This repository is infrastructure-first and requires app code to be added or initialized as submodules.
- Use `git submodule update --init --recursive` if service directories are managed as submodules.
- `docker/` is reserved for reusable Docker tooling and image registry assets.

# CI/CD & Loki Integration Guide

This document shows how to add Grafana Loki for log analysis, provides a simple GitHub Actions CI example, and explains how to test the application across three environments (dev, staging, main) on WSL.

---

## 1. Overview
- Add Loki + Promtail to capture container logs.
- Add a CI pipeline that runs tests and builds images on branch pushes (dev, staging, main).
- Use the existing `docker-compose.*.yml` files and `environments/.env.*` files to run each environment locally on WSL.

---

## 2. Add Loki & Promtail (docker-compose snippet)
Add this to `docker-compose.loki.yml` (or append to your compose files under `monitoring/`):

```yaml
services:
  loki:
    image: grafana/loki:2.8.2
    container_name: loki
    ports:
      - "3100:3100"
    volumes:
      - loki_data:/loki
    command: -config.file=/etc/loki/local-config.yaml

  promtail:
    image: grafana/promtail:2.8.2
    container_name: promtail
    volumes:
      - /var/log:/var/log:ro
      - /var/lib/docker/containers:/var/lib/docker/containers:ro
      - ./monitoring/loki/promtail-config.yaml:/etc/promtail/promtail.yaml:ro
    command: -config.file=/etc/promtail/promtail.yaml

volumes:
  loki_data:
    driver: local
```

Create `monitoring/loki/promtail-config.yaml` (minimum config to tail Docker logs):

```yaml
server:
  http_listen_port: 9080
clients:
  - url: http://loki:3100/loki/api/v1/push
positions:
  filename: /tmp/positions.yaml
scrape_configs:
  - job_name: docker
    static_configs:
      - targets: ['localhost']
        labels:
          job: docker
          __path__: /var/lib/docker/containers/*/*-json.log
```

Notes:
- Ensure `promtail` can read the Docker logs path; on Docker Desktop/WSL the path may differ. Adjust `__path__` accordingly.
- Add a Grafana datasource pointing to `http://loki:3100` (or `http://localhost:3100` from host) and use Explore > Loki for queries.

---

## 3. Minimal GitHub Actions CI example
Place this example in `.github/workflows/ci.yml` to run tests and build images (no push):

```yaml
name: CI
on:
  push:
    branches: [ dev, staging, main ]

jobs:
  test-and-build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 18

      - name: Backend install and test
        working-directory: ./backend
        run: |
          npm ci
          npm test

      - name: Frontend install and test
        working-directory: ./frontend
        run: |
          npm ci
          npm test

      - name: Build Docker images
        run: |
          docker build -f backend/Dockerfile.dev -t mern-dev-backend:ci ./backend
          docker build -f frontend/Dockerfile.dev -t mern-dev-frontend:ci ./frontend
```

You can extend this to push images to a registry with `docker/login-action` and `docker/build-push-action`.

---

## 4. Testing on WSL across environments (dev / staging / main)
Prerequisites:
- Docker Desktop with WSL integration enabled (or Docker Engine inside WSL distro).
- `docker compose` installed in WSL (Docker CLI) or use `docker` from Windows terminal that talks to Docker Desktop.

Environment files:
- `environments/.env.dev` (already present)
- Create `environments/.env.staging` and `environments/.env.prod` with appropriate overrides (ports, credentials, feature flags).

Starting each environment (examples):

Dev (local development, mounts, nodemon):
```bash
cd /path/to/mern-devops-infra
docker compose -f docker-compose.dev.yml up -d --build
```

Staging (use staging compose file):
```bash
cd /path/to/mern-devops-infra
docker compose -f docker-compose.staging.yml up -d --build
```

Main / Production (use prod compose file):
```bash
cd /path/to/mern-devops-infra
docker compose -f docker-compose.prod.yml up -d --build
```

Notes:
- If your compose files share services, prefer `-f docker-compose.yml -f docker-compose.overrides.yml` or create environment-specific override files that reuse common definitions.
- To include Loki when bringing up monitoring, combine files:
```bash
docker compose -f docker-compose.dev.yml -f docker-compose.loki.yml up -d --build
```

Switch branches and run CI locally:
- To simulate a branch pipeline locally, checkout the branch (`dev`, `staging`, `main`) and run `npm test` or `docker compose up` to confirm behavior.

---

## 5. Useful commands
- Follow logs:
```bash
# all services
docker compose -f docker-compose.dev.yml logs -f
# only promtail and loki
docker compose -f docker-compose.loki.yml logs -f promtail loki
```

- Query logs in Grafana Explore with Loki: `\{job="docker"\}` or `{job="backend"}` depending on labels.

- Restart services:
```bash
docker compose -f docker-compose.dev.yml restart backend
```

---

## 6. Next steps / Checklist
- [ ] Add `docker-compose.loki.yml` to repo (or merge into infra compose files).
- [ ] Add `monitoring/loki/promtail-config.yaml` to repo and adjust paths for WSL.
- [ ] Add `.github/workflows/ci.yml` and iterate until CI passes on branches.
- [ ] Configure Grafana datasource for Loki: `http://loki:3100` (or host URL).

---

If you want, I can:
- create the `docker-compose.loki.yml` and `monitoring/loki/promtail-config.yaml` files in the repo now,
- add the `.github/workflows/ci.yml` workflow file,
- or generate example `environments/.env.staging` and `.env.prod` files. Tell me which to add next.
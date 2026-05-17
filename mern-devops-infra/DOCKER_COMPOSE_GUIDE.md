# Docker Compose Development Guide

This guide explains how to manage the MERN DevOps development environment using Docker Compose.

## Quick Commands

### Start Services
```bash
cd e:/NKU\ Laptop/new-folder/DevOps/mern-devops-infra
docker compose -f docker-compose.dev.yml up -d
```

**Explanation:**
- `-f docker-compose.dev.yml` — Specifies the development compose file
- `-d` — Detached mode (runs in background)

### Stop Services (Keep data)
```bash
docker compose -f docker-compose.dev.yml down
```

**Explanation:**
- Stops all containers but preserves volumes (database data is kept)

### Stop Services and Remove All Data
```bash
docker compose -f docker-compose.dev.yml down -v
```

**Explanation:**
- `-v` — Removes volumes (deletes database, cache, etc.)
- Use this when you need a fresh start

### Rebuild and Start
```bash
docker compose -f docker-compose.dev.yml up -d --build
```

**Explanation:**
- `--build` — Rebuilds images from Dockerfile.dev (use when dependencies change)
- `-d` — Runs in detached mode

---

## Viewing Logs

### View All Logs (Last 100 lines)
```bash
docker compose -f docker-compose.dev.yml logs --tail 100
```

### Follow Logs in Real-Time
```bash
docker compose -f docker-compose.dev.yml logs -f
```

**Explanation:**
- `-f` — Follow mode (streams logs live, press Ctrl+C to exit)

### View Specific Service Logs
```bash
# Backend logs
docker compose -f docker-compose.dev.yml logs -f backend

# Frontend logs
docker compose -f docker-compose.dev.yml logs -f frontend

# PostgreSQL logs
docker compose -f docker-compose.dev.yml logs -f postgres

# Nginx logs
docker compose -f docker-compose.dev.yml logs -f nginx

# Prometheus logs
docker compose -f docker-compose.dev.yml logs -f prometheus

# Grafana logs
docker compose -f docker-compose.dev.yml logs -f grafana
```

### View Last N Lines from Specific Service
```bash
docker compose -f docker-compose.dev.yml logs --tail 50 backend
```

### Combine Multiple Services
```bash
docker compose -f docker-compose.dev.yml logs -f backend frontend nginx
```

---

## Check Service Status

### View All Running Containers
```bash
docker compose -f docker-compose.dev.yml ps
```

**Output shows:**
- Container name
- Status (Up, Down, Unhealthy)
- Port mappings

### View Health Status
```bash
docker compose -f docker-compose.dev.yml ps --format "table {{.Names}}\t{{.Status}}"
```

---

## Full Workflow Example

### 1. Start Fresh Development Session
```bash
cd e:/NKU\ Laptop/new-folder/DevOps/mern-devops-infra

# Remove old containers and volumes
docker compose -f docker-compose.dev.yml down -v

# Start everything with rebuild
docker compose -f docker-compose.dev.yml up -d --build

# Wait a few seconds for services to start
sleep 5

# Check status
docker compose -f docker-compose.dev.yml ps
```

### 2. Monitor Services
```bash
# Watch all logs
docker compose -f docker-compose.dev.yml logs -f

# In another terminal, watch just backend
docker compose -f docker-compose.dev.yml logs -f backend
```

### 3. Test API
```bash
# From your host machine
curl -i http://localhost:8080/api/tasks
curl -i http://localhost:8080/api/health
```

### 4. Access UIs
- **Frontend:** http://localhost:8436
- **Backend API:** http://localhost:6833
- **Nginx (Reverse Proxy):** http://localhost:8080
- **Prometheus:** http://localhost:9090
- **Grafana:** http://localhost:3001 (admin / admin123)
- **PostgreSQL:** localhost:9598 (devuser / devpass)

### 5. Stop for the Day
```bash
# Keep data (volumes preserved)
docker compose -f docker-compose.dev.yml down

# OR: Clean up everything
docker compose -f docker-compose.dev.yml down -v
```

---

## Troubleshooting

### See Recent Errors
```bash
docker compose -f docker-compose.dev.yml logs --tail 200 | grep -i error
```

### Get Detailed Error Context
```bash
docker compose -f docker-compose.dev.yml logs --tail 500 backend
```

### Restart a Single Service
```bash
docker compose -f docker-compose.dev.yml restart backend
```

### Rebuild Only One Service
```bash
docker compose -f docker-compose.dev.yml up -d --build backend
```

### View Container Processes
```bash
docker compose -f docker-compose.dev.yml top backend
```

---

## Service Health Checks

Each service has a health check. View them:
```bash
docker compose -f docker-compose.dev.yml ps
```

Look for status like:
- `Up 5 minutes (healthy)` — Service is running well
- `Up 5 minutes (unhealthy)` — Service has issues
- `health: starting` — Service still initializing

---

## Useful Aliases (Optional)

Add to your `.bashrc` or `.zshrc`:

```bash
alias devcompose='docker compose -f docker-compose.dev.yml'
alias devup='docker compose -f docker-compose.dev.yml up -d'
alias devdown='docker compose -f docker-compose.dev.yml down'
alias devlogs='docker compose -f docker-compose.dev.yml logs -f'
alias devps='docker compose -f docker-compose.dev.yml ps'
```

Then you can use:
```bash
devlogs backend
devps
devdown -v
```

---

## Environment Variables

Dev environment file: `environments/.env.dev`

Key variables:
```
NODE_ENV=development
DATABASE_URL=postgresql://devuser:devpass@postgres:5432/mern_dev
BACKEND_URL=http://localhost:6833
FRONTEND_URL=http://localhost:8436
```

Changes to `.env.dev` require a restart:
```bash
docker compose -f docker-compose.dev.yml down
docker compose -f docker-compose.dev.yml up -d
```

---

## Performance Notes

- First `up` takes longer (downloads images, builds containers)
- Subsequent starts are faster (uses cached layers)
- Database migrations run automatically on postgres startup
- Use `--no-cache` to force full rebuild: `docker compose -f docker-compose.dev.yml build --no-cache`

---

## Need Help?

If containers crash, check logs:
```bash
docker compose -f docker-compose.dev.yml logs --tail 300 backend
```

Common issues:
- **Port already in use:** Change port in `docker-compose.dev.yml`
- **Permission denied:** Ensure Docker daemon is running
- **Out of disk space:** Run `docker system prune -a` to clean up unused images

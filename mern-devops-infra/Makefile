.PHONY: help dev-up dev-down dev-logs staging-up staging-down staging-logs prod-up prod-down prod-logs \
        logs test backup restore health clean-dev clean-staging clean-prod clean-all ps

help:
	@echo "MERN DevOps Infrastructure - Make Commands"
	@echo ""
	@echo "Development Environment:"
	@echo "  make dev-up              Start development environment"
	@echo "  make dev-down            Stop development environment"
	@echo "  make dev-logs            View development logs (all services)"
	@echo "  make dev-logs-frontend   View frontend logs only"
	@echo "  make dev-logs-backend    View backend logs only"
	@echo "  make dev-logs-db         View database logs only"
	@echo ""
	@echo "Staging Environment:"
	@echo "  make staging-up          Start staging environment"
	@echo "  make staging-down        Stop staging environment"
	@echo "  make staging-logs        View staging logs (all services)"
	@echo ""
	@echo "Production Environment:"
	@echo "  make prod-up             Start production environment"
	@echo "  make prod-down           Stop production environment"
	@echo "  make prod-logs           View production logs (all services)"
	@echo ""
	@echo "Health & Monitoring:"
	@echo "  make health-dev          Check health of dev environment"
	@echo "  make health-staging      Check health of staging environment"
	@echo "  make health-prod         Check health of prod environment"
	@echo ""
	@echo "Database Operations:"
	@echo "  make backup-dev          Backup dev database"
	@echo "  make backup-staging      Backup staging database"
	@echo "  make backup-prod         Backup production database"
	@echo ""
	@echo "Docker & Cleanup:"
	@echo "  make ps                  List all containers"
	@echo "  make clean-dev           Remove dev containers and volumes"
	@echo "  make clean-staging       Remove staging containers and volumes"
	@echo "  make clean-prod          Remove prod containers and volumes"
	@echo "  make clean-all           Remove all containers and volumes"
	@echo ""

# Development Environment
dev-up:
	@echo "Starting development environment..."
	docker-compose -f docker-compose.dev.yml up -d
	@echo "✓ Development environment started"
	@echo "Frontend:   http://localhost:8436"
	@echo "Backend:    http://localhost:6833"
	@echo "Nginx:      http://localhost:8080"
	@echo "Grafana:    http://localhost:3001 (admin/admin123)"
	@echo "Prometheus: http://localhost:9090"

dev-down:
	@echo "Stopping development environment..."
	docker-compose -f docker-compose.dev.yml down
	@echo "✓ Development environment stopped"

dev-logs:
	docker-compose -f docker-compose.dev.yml logs -f

dev-logs-frontend:
	docker-compose -f docker-compose.dev.yml logs -f frontend

dev-logs-backend:
	docker-compose -f docker-compose.dev.yml logs -f backend

dev-logs-db:
	docker-compose -f docker-compose.dev.yml logs -f postgres

# Staging Environment
staging-up:
	@echo "Starting staging environment..."
	docker-compose -f docker-compose.staging.yml up -d
	@echo "✓ Staging environment started"
	@echo "Frontend:   http://localhost:8437"
	@echo "Backend:    http://localhost:6834"
	@echo "Nginx:      http://localhost:8081"
	@echo "Grafana:    http://localhost:3002 (admin/admin123)"
	@echo "Prometheus: http://localhost:9090"

staging-down:
	@echo "Stopping staging environment..."
	docker-compose -f docker-compose.staging.yml down
	@echo "✓ Staging environment stopped"

staging-logs:
	docker-compose -f docker-compose.staging.yml logs -f

# Production Environment
prod-up:
	@echo "Starting production environment..."
	docker-compose -f docker-compose.prod.yml up -d
	@echo "✓ Production environment started"
	@echo "Frontend:   http://localhost:8438"
	@echo "Backend:    http://localhost:6835"
	@echo "Nginx:      http://localhost:8082"
	@echo "Grafana:    http://localhost:3003 (admin/admin123)"
	@echo "Prometheus: http://localhost:9091"

prod-down:
	@echo "Stopping production environment..."
	docker-compose -f docker-compose.prod.yml down
	@echo "✓ Production environment stopped"

prod-logs:
	docker-compose -f docker-compose.prod.yml logs -f

# Health Checks
health-dev:
	@bash scripts/healthcheck.sh dev

health-staging:
	@bash scripts/healthcheck.sh staging

health-prod:
	@bash scripts/healthcheck.sh prod

# Database Backups
backup-dev:
	@bash scripts/backup.sh dev

backup-staging:
	@bash scripts/backup.sh staging

backup-prod:
	@bash scripts/backup.sh prod

# Utility Commands
ps:
	docker ps -a

clean-dev:
	@echo "Removing development containers and volumes..."
	docker-compose -f docker-compose.dev.yml down -v
	@echo "✓ Development environment cleaned"

clean-staging:
	@echo "Removing staging containers and volumes..."
	docker-compose -f docker-compose.staging.yml down -v
	@echo "✓ Staging environment cleaned"

clean-prod:
	@echo "Removing production containers and volumes..."
	docker-compose -f docker-compose.prod.yml down -v
	@echo "✓ Production environment cleaned"

clean-all:
	@echo "Removing all containers and volumes..."
	docker-compose -f docker-compose.dev.yml down -v
	docker-compose -f docker-compose.staging.yml down -v
	docker-compose -f docker-compose.prod.yml down -v
	@echo "✓ All environments cleaned"

# Start all environments (useful for demo)
all-up: dev-up staging-up prod-up
	@echo "✓ All environments are running!"

# Stop all environments
all-down: dev-down staging-down prod-down
	@echo "✓ All environments stopped!"

# Show status
status:
	@echo "=== Docker Container Status ==="
	@docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

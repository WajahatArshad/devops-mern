#!/bin/bash

# Health Check Script
# Verifies all services are running and healthy

set -e

ENVIRONMENT=${1:-dev}

case $ENVIRONMENT in
  dev)
    NGINX_PORT=8080
    FRONTEND_PORT=8436
    BACKEND_PORT=6833
    POSTGRES_PORT=9598
    PROMETHEUS_PORT=9090
    GRAFANA_PORT=3001
    ;;
  staging)
    NGINX_PORT=8081
    FRONTEND_PORT=8437
    BACKEND_PORT=6834
    POSTGRES_PORT=9599
    PROMETHEUS_PORT=9090
    GRAFANA_PORT=3002
    ;;
  prod)
    NGINX_PORT=8082
    FRONTEND_PORT=8438
    BACKEND_PORT=6835
    POSTGRES_PORT=9600
    PROMETHEUS_PORT=9091
    GRAFANA_PORT=3003
    ;;
  *)
    echo "Invalid environment. Use: dev, staging, or prod"
    exit 1
    ;;
esac

echo "🔍 Checking health of $ENVIRONMENT environment..."
echo ""

# Check Nginx
echo -n "Nginx (port $NGINX_PORT): "
if curl -s -f "http://localhost:$NGINX_PORT/health" > /dev/null; then
  echo "✓ Healthy"
else
  echo "✗ Unhealthy"
fi

# Check Frontend
echo -n "Frontend (port $FRONTEND_PORT): "
if curl -s -f "http://localhost:$FRONTEND_PORT" > /dev/null 2>&1; then
  echo "✓ Healthy"
else
  echo "✗ Unhealthy"
fi

# Check Backend
echo -n "Backend (port $BACKEND_PORT): "
if curl -s -f "http://localhost:$BACKEND_PORT/health" > /dev/null; then
  echo "✓ Healthy"
else
  echo "✗ Unhealthy"
fi

# Check PostgreSQL
echo -n "PostgreSQL (port $POSTGRES_PORT): "
if nc -z localhost $POSTGRES_PORT > /dev/null 2>&1; then
  echo "✓ Healthy"
else
  echo "✗ Unhealthy"
fi

# Check Prometheus
echo -n "Prometheus (port $PROMETHEUS_PORT): "
if curl -s -f "http://localhost:$PROMETHEUS_PORT/-/healthy" > /dev/null; then
  echo "✓ Healthy"
else
  echo "✗ Unhealthy"
fi

# Check Grafana
echo -n "Grafana (port $GRAFANA_PORT): "
if curl -s -f "http://localhost:$GRAFANA_PORT/api/health" > /dev/null; then
  echo "✓ Healthy"
else
  echo "✗ Unhealthy"
fi

echo ""
echo "✓ Health check complete!"

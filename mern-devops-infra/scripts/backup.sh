#!/bin/bash

# Backup PostgreSQL Database Script
# Usage: ./backup.sh [dev|staging|prod]

set -e

ENVIRONMENT=${1:-dev}
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="./backups"
BACKUP_FILE="$BACKUP_DIR/backup_${ENVIRONMENT}_${TIMESTAMP}.sql"

# Determine database credentials based on environment
case $ENVIRONMENT in
  dev)
    CONTAINER_NAME="mern-dev-postgres"
    DB_USER="devuser"
    DB_NAME="mern_dev"
    ;;
  staging)
    CONTAINER_NAME="mern-staging-postgres"
    DB_USER="staginguser"
    DB_NAME="mern_staging"
    ;;
  prod)
    CONTAINER_NAME="mern-prod-postgres"
    DB_USER="produser"
    DB_NAME="mern_prod"
    ;;
  *)
    echo "Invalid environment. Use: dev, staging, or prod"
    exit 1
    ;;
esac

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

echo "Creating backup for $ENVIRONMENT environment..."
echo "Backup file: $BACKUP_FILE"

# Execute pg_dump inside the container
docker exec "$CONTAINER_NAME" pg_dump -U "$DB_USER" "$DB_NAME" > "$BACKUP_FILE"

# Compress the backup
gzip "$BACKUP_FILE"
BACKUP_FILE="${BACKUP_FILE}.gz"

echo "✓ Backup completed successfully!"
echo "Backup saved to: $BACKUP_FILE"
echo "Backup size: $(du -h $BACKUP_FILE | cut -f1)"

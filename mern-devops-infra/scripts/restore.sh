#!/bin/bash

# Restore PostgreSQL Database Script
# Usage: ./restore.sh [dev|staging|prod] <backup_file>

set -e

ENVIRONMENT=${1:-dev}
BACKUP_FILE=${2:-}

if [ -z "$BACKUP_FILE" ]; then
  echo "Usage: ./restore.sh [dev|staging|prod] <backup_file>"
  echo "Example: ./restore.sh dev ./backups/backup_dev_20240101_120000.sql.gz"
  exit 1
fi

if [ ! -f "$BACKUP_FILE" ]; then
  echo "Error: Backup file not found: $BACKUP_FILE"
  exit 1
fi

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

echo "⚠️  WARNING: This will restore the database and overwrite existing data!"
echo "Environment: $ENVIRONMENT"
echo "Backup file: $BACKUP_FILE"
read -p "Are you sure you want to continue? (yes/no): " confirmation

if [ "$confirmation" != "yes" ]; then
  echo "Restore cancelled."
  exit 0
fi

echo "Restoring database from $BACKUP_FILE..."

# Check if file is compressed
if [[ "$BACKUP_FILE" == *.gz ]]; then
  gunzip -c "$BACKUP_FILE" | docker exec -i "$CONTAINER_NAME" psql -U "$DB_USER" "$DB_NAME"
else
  docker exec -i "$CONTAINER_NAME" psql -U "$DB_USER" "$DB_NAME" < "$BACKUP_FILE"
fi

echo "✓ Restore completed successfully!"

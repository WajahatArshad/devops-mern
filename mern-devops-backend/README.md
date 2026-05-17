# MERN Backend - Node.js + Express + PostgreSQL

A production-ready Node.js backend for the MERN DevOps project with PostgreSQL integration, structured logging, and comprehensive testing.

## Features

- 🚀 **Express.js** - Fast web framework
- 🗄️ **PostgreSQL** - Powerful relational database
- 📊 **Pino** - Structured JSON logging
- 🧪 **Jest + Supertest** - Testing framework
- 🏥 **Health Checks** - Service health monitoring
- 📈 **Prometheus Ready** - Metrics endpoint
- 🔐 **CORS** - Cross-origin resource sharing
- ⚡ **Connection Pooling** - Efficient database connections

## Quick Start

### Development

```bash
npm install
npm run dev
```

Server runs at `http://localhost:5000`

### Production

```bash
npm install --only=production
npm start
```

### Testing

```bash
# Run tests
npm test

# Watch mode
npm test -- --watch

# Coverage
npm test:coverage
```

### Code Quality

```bash
# Lint
npm run lint
```

## Project Structure

```
src/
├── index.js                 # Express app entry point
├── db.js                    # PostgreSQL connection pool
├── controllers/             # Route controllers
│   └── taskController.js
├── routes/                  # API routes
│   └── tasks.js
├── middleware/              # Express middleware
│   └── errorHandler.js
├── utils/                   # Utility functions
│   └── logger.js
└── models/                  # Data models (future)

migrations/                  # SQL migrations
├── 001_create_tasks_table.sql

__tests__/                   # Test suite
└── api.test.js
```

## API Endpoints

### Health Check
```http
GET /health
```

Returns service health status including database connectivity.

### Tasks CRUD

```http
GET    /tasks              # Get all tasks
POST   /tasks              # Create new task
GET    /tasks/:id          # Get single task
PUT    /tasks/:id          # Update task
DELETE /tasks/:id          # Delete task
```

### Task Object
```json
{
  "id": 1,
  "title": "string",
  "description": "string or null",
  "status": "pending|completed",
  "created_at": "ISO8601 timestamp",
  "updated_at": "ISO8601 timestamp"
}
```

## Environment Variables

Create `.env` file:

```env
# Server
BACKEND_PORT=5000
NODE_ENV=development
LOG_LEVEL=debug

# Database
POSTGRES_USER=devuser
POSTGRES_PASSWORD=devpass
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=mern_dev
```

## Database Setup

The database schema is created automatically when the container starts using the SQL file in `migrations/`.

### Manual Setup

```bash
# Connect to PostgreSQL
psql -U devuser -d mern_dev

# Run migration
\i migrations/001_create_tasks_table.sql
```

## Logging

Structured JSON logging with Pino:

```javascript
logger.info({ taskId: 1 }, 'Task created')
logger.error({ error }, 'Something went wrong')
```

## Docker Support

### Development

```bash
docker build -t mern-backend:dev -f Dockerfile.dev .
docker run -p 5000:5000 --env-file .env mern-backend:dev
```

### Production

```bash
docker build -t mern-backend:latest .
docker run -p 5000:5000 --env-file .env mern-backend:latest
```

## Connection Pooling

Configured with:
- Max 20 connections
- 30 second idle timeout
- 2 second connection timeout

## Error Handling

All errors are caught and formatted consistently:

```json
{
  "error": "Error message",
  "status": 400,
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## Testing

Jest tests cover:
- API endpoints
- Database operations
- Error handling
- Health checks

Run with:
```bash
npm test
npm test:coverage
```

## Contributing

1. Create feature branch: `git checkout -b feature/name`
2. Make changes
3. Run tests: `npm test`
4. Lint: `npm run lint`
5. Commit: `git commit -m "Add feature"`
6. Push: `git push origin feature/name`
7. Create Pull Request

## Performance

- Connection pooling: 20 max connections
- Query caching: Index on status and created_at
- Request logging: Pino HTTP logger
- Error handling: Global error handler

## Security

- Non-root container user
- CORS enabled
- Input validation
- SQL injection protection (parameterized queries)
- Error messages don't expose sensitive data

## Monitoring

- `/health` endpoint for liveness checks
- `/metrics` endpoint for Prometheus scraping
- Structured JSON logs for centralized logging
- Container health check configuration

## License

MIT - See LICENSE file

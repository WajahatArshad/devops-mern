# MERN Frontend - React + Vite + Vitest

A modern React frontend for the MERN DevOps project built with Vite and tested with Vitest.

## Features

- ⚡ **Vite** - Lightning-fast build tool
- ⚛️ **React 18** - Latest React features
- 🧪 **Vitest** - Fast unit testing framework
- 🎨 **Modern CSS** - Responsive design with no dependencies
- 🔌 **Axios** - HTTP client for API integration
- ♿ **Accessible** - WCAG compliant components

## Quick Start

### Development

```bash
npm install
npm run dev
```

Server runs at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

### Testing

```bash
# Run tests
npm test

# Watch mode
npm test -- --watch

# Coverage
npm test:coverage

# UI mode
npm run test:ui
```

### Code Quality

```bash
# Lint
npm run lint

# Format
npm run format
```

## Project Structure

```
src/
├── components/          # React components
│   ├── HealthCheck.jsx
│   ├── TodoForm.jsx
│   ├── TodoList.jsx
│   └── TodoItem.jsx
├── hooks/               # Custom React hooks
│   └── useTask.js
├── services/            # API services
│   └── api.js
├── __tests__/           # Unit tests
├── App.jsx              # Root component
├── main.jsx             # Entry point
└── App.css              # Global styles
```

## Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:8080/api
```

## Components

### HealthCheck
Displays system health status with live updates.

### TodoForm
Form to create new tasks with title and optional description.

### TodoList
Displays all tasks in a list format with actions.

### TodoItem
Individual task item with edit and delete capabilities.

## API Integration

The frontend connects to the backend API at `/api`:

```javascript
GET    /tasks           # Get all tasks
GET    /tasks/:id       # Get single task
POST   /tasks           # Create task
PUT    /tasks/:id       # Update task
DELETE /tasks/:id       # Delete task
GET    /health          # Health check
```

## Docker Support

### Development

```bash
docker build -t mern-frontend:dev -f Dockerfile.dev .
docker run -p 5173:5173 mern-frontend:dev
```

### Production

```bash
docker build -t mern-frontend:latest .
docker run -p 80:80 mern-frontend:latest
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create feature branch: `git checkout -b feature/name`
2. Make changes
3. Run tests: `npm test`
4. Commit: `git commit -m "Add feature"`
5. Push: `git push origin feature/name`
6. Create Pull Request

## License

MIT - See LICENSE file

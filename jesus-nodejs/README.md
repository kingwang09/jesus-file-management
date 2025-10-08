# Jesus Node.js Backend

A production-ready Node.js backend application built with Express.js, following best practices and modern architecture patterns.

## 🚀 Features

- ✅ **Express.js** - Fast, unopinionated web framework
- ✅ **ES6 Modules** - Modern JavaScript with import/export
- ✅ **Security** - Helmet, CORS, Rate Limiting
- ✅ **Logging** - Winston for application logging, Morgan for HTTP logs
- ✅ **Error Handling** - Centralized error handling with custom error classes
- ✅ **Input Validation** - Joi schema validation
- ✅ **Code Quality** - ESLint + Prettier for consistent code style
- ✅ **Environment Configuration** - dotenv for environment variables
- ✅ **API Versioning** - Built-in support for API versions
- ✅ **Health Checks** - Health and readiness endpoints
- ✅ **Graceful Shutdown** - Proper cleanup on server shutdown

## 📋 Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jesus-nodejs
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
NODE_ENV=development
PORT=3000
LOG_LEVEL=info
CORS_ORIGIN=http://localhost:3000
```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
The server will start with hot-reload enabled using nodemon.

### Production Mode
```bash
npm start
```

### Run Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

## 🧪 Code Quality

### Linting
```bash
# Check for linting errors
npm run lint

# Fix linting errors automatically
npm run lint:fix
```

### Formatting
```bash
# Check formatting
npm run format:check

# Format all files
npm run format
```

## 📁 Project Structure

```
jesus-nodejs/
├── src/
│   ├── config/              # Configuration files
│   │   ├── index.js         # Main config aggregator
│   │   ├── database.js      # Database configuration
│   │   └── logger.js        # Winston logger setup
│   ├── controllers/         # Request handlers
│   │   ├── index.js
│   │   └── health.controller.js
│   ├── middleware/          # Custom middleware
│   │   ├── errorHandler.js  # Global error handler
│   │   ├── notFound.js      # 404 handler
│   │   └── validateRequest.js
│   ├── routes/              # API routes
│   │   ├── index.js         # Route aggregator
│   │   └── v1/              # API v1
│   │       ├── index.js
│   │       └── health.routes.js
│   ├── services/            # Business logic layer
│   │   └── index.js
│   ├── utils/               # Utility functions
│   │   ├── AppError.js      # Custom error class
│   │   ├── asyncHandler.js  # Async wrapper
│   │   ├── response.js      # Response helpers
│   │   └── index.js
│   ├── validators/          # Input validation schemas
│   │   └── index.js
│   └── app.js               # Express app setup
├── tests/                   # Test files
│   ├── integration/
│   └── unit/
├── logs/                    # Application logs (gitignored)
├── docs/                    # Documentation
│   └── API.md
├── scripts/                 # Utility scripts
├── .env.example             # Environment template
├── .gitignore
├── .eslintrc.json          # ESLint configuration
├── .prettierrc             # Prettier configuration
├── .editorconfig           # EditorConfig
├── server.js               # Application entry point
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Root
- `GET /` - API information
- `GET /api` - API v1 information

### Health Checks
- `GET /api/v1/health` - Application health status
- `GET /api/v1/health/ready` - Application readiness check

For detailed API documentation, see [API.md](docs/API.md)

## 🏗️ Architecture

### Layered Architecture

```
Request → Routes → Controllers → Services → Database
                      ↓
                  Middleware
                      ↓
                Error Handler
```

### Key Concepts

- **Routes**: Define API endpoints and map to controllers
- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic and data processing
- **Middleware**: Process requests before reaching controllers
- **Utils**: Reusable helper functions and utilities

## 🔒 Security Features

- **Helmet**: Sets security-related HTTP headers
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Prevents abuse with request rate limiting
- **Input Validation**: Joi schema validation for request data
- **Error Sanitization**: No stack traces in production

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment (development/production) | development |
| PORT | Server port | 3000 |
| APP_NAME | Application name | jesus-nodejs |
| LOG_LEVEL | Logging level (error/warn/info/debug) | info |
| CORS_ORIGIN | Allowed CORS origin | http://localhost:3000 |
| RATE_LIMIT_WINDOW_MS | Rate limit window in ms | 900000 (15 min) |
| RATE_LIMIT_MAX_REQUESTS | Max requests per window | 100 |

## 🧩 Adding New Features

### 1. Create a Controller
```javascript
// src/controllers/user.controller.js
import { sendSuccess } from '../utils/response.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getUsers = asyncHandler(async (req, res) => {
  const users = []; // Your logic here
  sendSuccess(res, 200, 'Users retrieved', users);
});
```

### 2. Create Routes
```javascript
// src/routes/v1/user.routes.js
import express from 'express';
import { getUsers } from '../../controllers/user.controller.js';

const router = express.Router();
router.get('/', getUsers);

export default router;
```

### 3. Register Routes
```javascript
// src/routes/v1/index.js
import userRoutes from './user.routes.js';

router.use('/users', userRoutes);
```

## 🧪 Testing

Tests are organized in the `tests/` directory:
- `tests/unit/` - Unit tests for individual functions
- `tests/integration/` - Integration tests for API endpoints

Example test:
```javascript
import request from 'supertest';
import app from '../src/app.js';

describe('GET /api/v1/health', () => {
  it('should return health status', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
```

## 📊 Logging

The application uses Winston for logging:
- Console output (formatted for readability in development)
- File output (`logs/combined.log`, `logs/error.log`)
- Automatic log rotation (5MB max, 5 files)

Log levels: error, warn, info, debug

## 🔄 Error Handling

Centralized error handling with custom `AppError` class:

```javascript
import AppError from '../utils/AppError.js';

// Throwing errors
throw new AppError('User not found', 404);

// Errors are automatically caught and handled
```

## 🤝 Contributing

1. Follow the existing code style (enforced by ESLint + Prettier)
2. Write tests for new features
3. Update documentation as needed
4. Ensure all tests pass before submitting

## 📄 License

MIT

## 👤 Author

Your Name

## 🙏 Acknowledgments

Built with best practices from the Node.js and Express.js communities.

# API Documentation

## Base URL

```
Development: http://localhost:3000/api
Production: https://your-domain.com/api
```

## API Versioning

All endpoints are versioned under `/api/v1/`

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Success message",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "status": "fail",
  "message": "Error message",
  "errors": [
    // Error details (optional)
  ]
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Success message",
  "data": [
    // Array of items
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

## HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 422 | Validation Error |
| 429 | Too Many Requests |
| 500 | Internal Server Error |
| 503 | Service Unavailable |

## Rate Limiting

- **Window**: 15 minutes
- **Max Requests**: 100 per IP
- **Headers**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

## Authentication

(To be implemented)

```
Authorization: Bearer <token>
```

## Endpoints

### Root

#### Get API Information
```http
GET /api
```

**Response:**
```json
{
  "success": true,
  "message": "Jesus Node.js API",
  "version": "1.0.0",
  "endpoints": {
    "v1": "/api/v1",
    "health": "/api/v1/health"
  }
}
```

---

### Health Checks

#### Health Check
```http
GET /api/v1/health
```

Returns the current health status of the application.

**Response:**
```json
{
  "success": true,
  "message": "Application is running",
  "data": {
    "status": "healthy",
    "timestamp": "2025-10-08T12:00:00.000Z",
    "uptime": 123.456,
    "environment": "development",
    "memory": {
      "used": 45.67,
      "total": 89.12,
      "unit": "MB"
    }
  }
}
```

#### Readiness Check
```http
GET /api/v1/health/ready
```

Returns whether the application is ready to serve requests.

**Response:**
```json
{
  "success": true,
  "message": "Application is ready",
  "data": {
    "ready": true
  }
}
```

**Error Response (503):**
```json
{
  "success": false,
  "message": "Application is not ready",
  "ready": false
}
```

---

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| VALIDATION_ERROR | Validation failed | Input validation error |
| NOT_FOUND | Resource not found | Requested resource doesn't exist |
| UNAUTHORIZED | Unauthorized | Authentication required |
| FORBIDDEN | Forbidden | Insufficient permissions |
| RATE_LIMIT_EXCEEDED | Too many requests | Rate limit exceeded |
| INTERNAL_ERROR | Internal server error | Unexpected server error |

---

## Common Request Headers

```
Content-Type: application/json
Accept: application/json
Authorization: Bearer <token>
```

## Common Response Headers

```
Content-Type: application/json
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1234567890
```

---

## Examples

### cURL Examples

#### Health Check
```bash
curl -X GET http://localhost:3000/api/v1/health
```

#### With Authentication (when implemented)
```bash
curl -X GET http://localhost:3000/api/v1/resource \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json"
```

#### POST Request Example (when implemented)
```bash
curl -X POST http://localhost:3000/api/v1/resource \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "field1": "value1",
    "field2": "value2"
  }'
```

### JavaScript/Fetch Examples

#### Health Check
```javascript
fetch('http://localhost:3000/api/v1/health')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

#### With Authentication (when implemented)
```javascript
fetch('http://localhost:3000/api/v1/resource', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN',
    'Content-Type': 'application/json'
  }
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

---

## Changelog

### Version 1.0.0 (2025-10-08)
- Initial API release
- Health check endpoints
- Basic API structure

---

## Support

For questions or issues, please contact: [your-email@example.com]

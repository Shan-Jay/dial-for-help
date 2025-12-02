# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Admin endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## Services Endpoints

### Get All Services
**GET** `/services`

Query Parameters:
- `serviceType` (optional): Filter by service type
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `search` (optional): Search in name, description, city

**Response:**
```json
{
  "services": [...],
  "totalPages": 5,
  "currentPage": 1,
  "total": 100
}
```

### Get Nearby Services
**GET** `/services/nearby`

Query Parameters:
- `latitude` (required): User's latitude
- `longitude` (required): User's longitude
- `serviceType` (optional): Filter by service type
- `radius` (optional): Search radius in km (default: 5)

**Response:**
```json
[
  {
    "_id": "...",
    "name": "John Electrician",
    "serviceType": "Electrician",
    "rating": 4.5,
    "address": { "city": "Springfield" },
    ...
  }
]
```

### Get Service Types
**GET** `/services/types`

**Response:**
```json
["Electrician", "Plumber", "Tailor", "Tutor", "Other"]
```

### Get Service Detail
**GET** `/services/:id`

**Response:**
```json
{
  "_id": "...",
  "name": "John Electrician",
  "email": "john@example.com",
  "phone": "9876543210",
  "whatsappNumber": "919876543210",
  "serviceType": "Electrician",
  "description": "...",
  "rating": 4.5,
  "reviewCount": 12,
  "address": { ... },
  "reviews": [...]
}
```

### Create Service Listing
**POST** `/services`

**Request Body:**
```json
{
  "name": "John Electrician",
  "email": "john@example.com",
  "phone": "9876543210",
  "whatsappNumber": "919876543210",
  "serviceType": "Electrician",
  "description": "Experienced electrician with 10 years experience",
  "latitude": 40.7128,
  "longitude": -74.0060,
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "yearsOfExperience": 10,
  "certifications": ["Licensed", "Certified"],
  "serviceArea": 5
}
```

**Response:**
```json
{
  "message": "Service listing created. Awaiting admin approval.",
  "service": { ... }
}
```

### Update Service
**PUT** `/services/:id`

**Request Body:** (Any field to update)
```json
{
  "description": "Updated description",
  "phone": "9876543211"
}
```

### Delete Service
**DELETE** `/services/:id`

**Response:**
```json
{
  "message": "Service deleted successfully"
}
```

---

## Reviews Endpoints

### Get Reviews for Service
**GET** `/reviews/:serviceProviderId`

**Response:**
```json
[
  {
    "_id": "...",
    "rating": 5,
    "comment": "Excellent work!",
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

### Add Review
**POST** `/reviews`

**Request Body:**
```json
{
  "serviceProviderId": "...",
  "userId": "user123",
  "rating": 5,
  "comment": "Great service, highly recommended!"
}
```

**Response:**
```json
{
  "_id": "...",
  "serviceProviderId": "...",
  "rating": 5,
  "comment": "Great service!",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

## Admin Endpoints

### Admin Login
**POST** `/admin/login`

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "admin": {
    "_id": "...",
    "email": "admin@example.com",
    "name": "Admin User",
    "role": "superadmin"
  }
}
```

### Get Dashboard Statistics
**GET** `/admin/dashboard/stats`

**Headers:** Authorization required

**Response:**
```json
{
  "totalServices": 150,
  "pendingServices": 5,
  "totalReviews": 450,
  "pendingReviews": 8,
  "servicesByType": [
    { "_id": "Electrician", "count": 50 },
    { "_id": "Plumber", "count": 40 }
  ]
}
```

### Get Pending Approvals
**GET** `/admin/approvals/pending`

**Headers:** Authorization required

**Response:**
```json
[
  {
    "_id": "...",
    "name": "New Provider",
    "email": "provider@example.com",
    "serviceType": "Plumber",
    "description": "...",
    "address": { ... },
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

### Approve Service
**PUT** `/admin/approvals/:serviceId`

**Headers:** Authorization required

**Response:**
```json
{
  "message": "Service approved",
  "service": { ... }
}
```

### Reject Service
**DELETE** `/admin/approvals/:serviceId`

**Headers:** Authorization required

**Response:**
```json
{
  "message": "Service rejected and deleted"
}
```

### Get Pending Reviews
**GET** `/admin/reviews/pending`

**Headers:** Authorization required

**Response:**
```json
[
  {
    "_id": "...",
    "serviceProviderId": "...",
    "rating": 3,
    "comment": "Average service",
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

### Approve Review
**PUT** `/admin/reviews/:reviewId`

**Headers:** Authorization required

**Response:**
```json
{
  "message": "Review approved",
  "review": { ... }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Latitude and longitude required"
}
```

### 401 Unauthorized
```json
{
  "message": "No token provided"
}
```

### 403 Forbidden
```json
{
  "message": "Invalid token"
}
```

### 404 Not Found
```json
{
  "message": "Service not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Something went wrong!"
}
```

---

## Rate Limiting

Currently no rate limiting implemented. Recommended to add for production:
```
Max 100 requests per 15 minutes per IP
```

## CORS

Configure CORS in backend:
```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

---

## Testing with cURL

### Get all services
```bash
curl http://localhost:5000/api/services
```

### Get nearby services
```bash
curl "http://localhost:5000/api/services/nearby?latitude=40.7128&longitude=-74.0060&radius=10"
```

### Create service
```bash
curl -X POST http://localhost:5000/api/services \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "phone": "9876543210",
    "whatsappNumber": "919876543210",
    "serviceType": "Electrician",
    "description": "Experienced electrician",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "address": {"city": "New York"}
  }'
```

### Admin Login
```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

---

## Postman Collection

Import this URL in Postman:
```
[Create a Postman collection URL from your exported file]
```

---

For more details, refer to README.md

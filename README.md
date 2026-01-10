# Expresso - Express TypeScript PostgreSQL CRUD API

A production-ready Express.js application built with TypeScript, TypeORM, and PostgreSQL, featuring a complete CRUD API with best practices.

## 🚀 Features

- **TypeScript** - Type-safe development
- **Express.js** - Fast, unopinionated web framework
- **TypeORM** - Powerful ORM for TypeScript and JavaScript
- **PostgreSQL** - Robust relational database
- **Class Validator** - Decorator-based validation
- **Error Handling** - Centralized error handling middleware
- **Security** - Helmet and CORS configured
- **Environment Config** - Type-safe configuration management

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository** (or navigate to the project directory)

```bash
cd /Users/mohaiminulhasan/Documents/experiments/expresso
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=expresso

API_VERSION=v1
```

4. **Set up PostgreSQL database**

Option A: Using Docker (recommended)
```bash
docker run --name postgres-dev \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=expresso \
  -p 5432:5432 \
  -d postgres:15
```

Option B: Using local PostgreSQL
```bash
# Create database
createdb expresso

# Or using psql
psql -U postgres -c "CREATE DATABASE expresso;"
```

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The server will start on `http://localhost:3000` with hot-reloading enabled.

### Production Mode

```bash
npm run build
npm start
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api/v1
```

### Health Check
```http
GET /health
```

### User Endpoints

#### Create User
```http
POST /api/v1/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response (201 Created)**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-20T12:00:00.000Z",
      "updatedAt": "2024-01-20T12:00:00.000Z"
    }
  }
}
```

#### Get All Users
```http
GET /api/v1/users
```

**Response (200 OK)**
```json
{
  "status": "success",
  "results": 2,
  "data": {
    "users": [...]
  }
}
```

#### Get User by ID
```http
GET /api/v1/users/:id
```

**Response (200 OK)**
```json
{
  "status": "success",
  "data": {
    "user": {...}
  }
}
```

#### Update User
```http
PUT /api/v1/users/:id
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Response (200 OK)**
```json
{
  "status": "success",
  "data": {
    "user": {...}
  }
}
```

#### Delete User
```http
DELETE /api/v1/users/:id
```

**Response (204 No Content)**

### Error Responses

#### Validation Error (400)
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "constraints": {
        "isEmail": "Invalid email format"
      }
    }
  ]
}
```

#### Not Found (404)
```json
{
  "status": "error",
  "message": "User not found"
}
```

#### Conflict (409)
```json
{
  "status": "error",
  "message": "User with this email already exists"
}
```

## 📁 Project Structure

```
expresso/
├── src/
│   ├── config/
│   │   ├── database.ts      # TypeORM configuration
│   │   └── env.ts           # Environment variables
│   ├── controllers/
│   │   └── UserController.ts
│   ├── dto/
│   │   └── user.dto.ts      # Data Transfer Objects
│   ├── entities/
│   │   └── User.entity.ts   # TypeORM entities
│   ├── middleware/
│   │   ├── errorHandler.ts
│   │   └── validateRequest.ts
│   ├── routes/
│   │   ├── index.ts
│   │   └── user.routes.ts
│   ├── services/
│   │   └── UserService.ts
│   ├── utils/
│   │   └── AppError.ts
│   ├── app.ts               # Express app setup
│   └── server.ts            # Server entry point
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🏗️ Architecture

The application follows a layered architecture:

1. **Routes** - Define API endpoints
2. **Controllers** - Handle HTTP requests/responses
3. **Services** - Business logic
4. **Entities** - Database models (TypeORM)
5. **DTOs** - Data validation and transformation
6. **Middleware** - Request processing and error handling

## 🔒 Best Practices Implemented

- ✅ TypeScript strict mode
- ✅ Input validation with class-validator
- ✅ Centralized error handling
- ✅ Environment-based configuration
- ✅ Security headers with Helmet
- ✅ CORS configuration
- ✅ Graceful shutdown handling
- ✅ Database connection pooling
- ✅ Proper HTTP status codes
- ✅ Consistent API response format

## 🧪 Testing

Test the API using curl, Postman, or any HTTP client:

```bash
# Create a user
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# Get all users
curl http://localhost:3000/api/v1/users

# Get user by ID
curl http://localhost:3000/api/v1/users/{id}

# Update user
curl -X PUT http://localhost:3000/api/v1/users/{id} \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe"}'

# Delete user
curl -X DELETE http://localhost:3000/api/v1/users/{id}
```

## 📝 License

ISC

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

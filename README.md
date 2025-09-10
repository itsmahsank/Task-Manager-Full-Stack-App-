# Task Manager Backend API

A RESTful API built with Node.js, Express.js, and MongoDB for managing tasks with user authentication and role-based access control.

## Features

- 🔐 **JWT Authentication** - Secure user registration and login
- 👥 **Role-based Access Control** - Admin and User roles
- 📝 **Task Management** - CRUD operations for tasks
- 🔒 **Authorization** - Users can only manage their own tasks
- 👨‍💼 **Admin Features** - Admins can view and manage all tasks
- 🗄️ **MongoDB Integration** - Data persistence with Mongoose ODM

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **Environment**: dotenv for configuration

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)

### Tasks
- `POST /api/tasks` - Create a new task (Protected)
- `GET /api/tasks` - Get user's tasks (Protected)
- `PUT /api/tasks/:id` - Update a task (Protected)
- `DELETE /api/tasks/:id` - Delete a task (Protected)
- `GET /api/tasks/all` - Get all tasks (Admin only)

## Task Model

```json
{
  "title": "string (required)",
  "description": "string (required)",
  "status": "pending | in-progress | completed",
  "priority": "low | medium | high",
  "dueDate": "Date (required)",
  "user": "ObjectId (required)"
}
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-manager-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the `src` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/task-manager
   JWT_SECRET=your_jwt_secret_key_here
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## Usage

### Register a User
```bash
POST http://localhost:5000/api/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```bash
POST http://localhost:5000/api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create a Task
```bash
POST http://localhost:5000/api/tasks
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Learn Node.js",
  "description": "Complete Node.js tutorial",
  "status": "pending",
  "priority": "high",
  "dueDate": "2025-12-31T00:00:00.000Z"
}
```

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Role-based Access

- **Users**: Can only view, create, update, and delete their own tasks
- **Admins**: Can view all tasks from all users and manage any task

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.

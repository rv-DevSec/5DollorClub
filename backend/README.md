# 5 Dollar Club Backend API

A RESTful API for the 5 Dollar Club website built with Express.js and MongoDB.

## Features

- **Authentication**: JWT-based authentication with user registration and login
- **Blog Posts**: CRUD operations for blog posts with search and pagination
- **Team Management**: Manage team members with social links
- **Contact Form**: Handle contact form submissions
- **Security**: Helmet, CORS, rate limiting, input validation
- **Error Handling**: Centralized error handling with consistent error responses

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```env
NODE_ENV=development
PORT=3001
MONGODB_URI=mongodb://localhost:27017/5dollarclub
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

3. Start MongoDB (if running locally)

4. Run the application:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user (Protected)
- `PUT /api/v1/auth/profile` - Update user profile (Protected)
- `POST /api/v1/auth/logout` - Logout user (Protected)

### Posts
- `GET /api/v1/posts` - Get all posts (with search, pagination)
- `GET /api/v1/posts/popular` - Get popular posts
- `GET /api/v1/posts/latest` - Get latest posts
- `GET /api/v1/posts/:id` - Get single post
- `POST /api/v1/posts` - Create post (Admin only)
- `PUT /api/v1/posts/:id` - Update post (Admin only)
- `DELETE /api/v1/posts/:id` - Delete post (Admin only)

### Team
- `GET /api/v1/team` - Get all team members
- `GET /api/v1/team/:id` - Get single team member
- `POST /api/v1/team` - Create team member (Admin only)
- `PUT /api/v1/team/:id` - Update team member (Admin only)
- `DELETE /api/v1/team/:id` - Delete team member (Admin only)

### Contact
- `POST /api/v1/contact` - Submit contact form
- `GET /api/v1/contact` - Get all contact submissions (Admin only)
- `GET /api/v1/contact/:id` - Get single contact (Admin only)
- `PUT /api/v1/contact/:id` - Update contact status (Admin only)
- `DELETE /api/v1/contact/:id` - Delete contact (Admin only)

## Authentication

Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Rate Limiting

- General API: 100 requests per 15 minutes per IP
- Authentication: 5 requests per 15 minutes per IP
- Contact form: 3 submissions per hour per IP

## Error Responses

All errors follow this format:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": {} // Optional additional details
  }
}
```

## Sample Data

The application includes seed data that creates:
- An admin user (email: admin@5dollarclub.com, password: admin123)
- Sample team members
- Sample blog posts

## Development

The application uses:
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Joi** - Validation
- **Helmet** - Security
- **Morgan** - Logging

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure a production MongoDB URI
4. Set up proper CORS origins
5. Consider using PM2 for process management

## Health Check

The API includes a health check endpoint:
- `GET /health` - Returns server status and timestamp

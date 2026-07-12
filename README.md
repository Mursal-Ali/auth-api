# Authentication API

A secure RESTful Authentication API built with **Node.js**, **Express.js**, and **MongoDB**. This project provides a complete user authentication system including user registration, login, JWT authentication, password reset via email, and protected routes.

---

## Features

- User registration
- User login with JSON Web Tokens (JWT)
- Password hashing using bcrypt
- Forgot password via email
- Secure password reset using hashed reset tokens
- Protected routes using authentication middleware
- Get authenticated user profile

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Nodemailer

---

## Development Tools

- Postman (API testing)

---

## Project Structure

```
auth-api
│
├── config
│   ├── db.js
│   └── email.js
│
├── controllers
│   └── authController.js
│
├── middleware
│   └── authMiddleware.js
│
├── models
│   └── User.js
│
├── routes
│   └── authRoutes.js
│
├── utils
│   └── tokens.js
│
├── app.js
├── server.js
├── .env
├── .gitignore
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Navigate into the project

```bash
cd auth-api
```

Install dependencies

```bash
npm install
```

Create a `.env` file and configure the following variables:

```env
MONGO_URI=your_mongodb_connection
PORT=3000
JWT_SECRET=your_secret_key
JWT_EXPIRE=3d
EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
```

Start the development server

```bash
npm run dev
```

---

## API Endpoints

### Register User

```
POST /api/auth/register
```

Registers a new user.

---

### Login User

```
POST /api/auth/login
```

Authenticates a user and returns a JWT token.

---

### Forgot Password

```
POST /api/auth/forgot-password
```

Generates a secure password reset token and sends a reset email.

---

### Reset Password

```
POST /api/auth/reset-password/:token
```

Resets the user's password using the reset token.

---

### Get Profile

```
GET /api/auth/profile
```

Protected route that returns the authenticated user's profile.

Authorization Header

```
Bearer <JWT_TOKEN>
```

---

## Security Features

- Passwords are hashed using bcrypt before storage.
- JWT-based authentication.
- Secure password reset tokens generated using Node.js crypto.
- Password reset tokens are hashed before being stored in the database.
- Protected routes are secured using authentication middleware.

---

## Future Improvements

- Email verification
- Refresh Tokens
- Logout with token blacklist
- Rate limiting
- Request validation
- Unit and integration tests
- Docker support
- API documentation with Swagger

--- 

## Author

**Mursal Ugas Ali**

MERN Stack Developer

LinkedIn: [Mursal Ugas Ali](https://www.linkedin.com/in/mursal-ugas-remote)

---

## License

This project is available for learning and educational purposes.

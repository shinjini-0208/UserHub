# UserHub – Secure Authentication Platform

UserHub is a full-stack web application built using the MERN stack. It provides secure user registration, login, email verification, password recovery and a personalised dashboard.

## Features

- User registration with input validation
- Secure password hashing using bcryptjs
- Email verification using OTP
- Login and logout with JWT authentication
- Forgot password and password reset
- Protected routes
- Personalised user dashboard

## Tech Stack

**Frontend:** React.js, Vite, Tailwind CSS, Axios, React Router

**Backend:** Node.js, Express.js, MongoDB, Mongoose

**Security & Email:** JWT, bcryptjs, Zod, Nodemailer

## Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/UserHub.git
cd UserHub
```

**2. Install backend dependencies**

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure your MongoDB, JWT, OTP and SMTP credentials.

Start the backend:

```bash
npm run dev
```

**3. Install frontend dependencies**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Architecture

UserHub follows a three-tier architecture:

- **Frontend:** React-based user interface.
- **Backend:** Express.js REST API handling authentication and application logic.
- **Database:** MongoDB Atlas for storing user and authentication information.

Nodemailer is used for email verification and password reset.

## Author

**Shinjini Biswas**

B.Tech – Computer Science and Engineering

[GitHub](https://github.com/shinjini-0208) | [LinkedIn](https://www.linkedin.com/in/shinjini-biswas)

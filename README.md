# Full-Stack Note-Taking Application

This is a complete full-stack note-taking application built for the Highway Delite Full Stack Development internship assignment. The application provides a secure and user-friendly platform for users to create, manage, and delete their personal notes.

---

## Live Demo

**Frontend URL:** https://highway-delite-notes-app-k7zm.vercel.app/signup

**Backend URL:** https://highway-delite-notes-app.vercel.app

---

## Features Implemented

-   **Dual Authentication Methods**: Users can sign up and sign in seamlessly using either an **Email + OTP** flow or their **Google account**.
-   **Secure JWT Sessions**: User sessions are protected using JSON Web Tokens, ensuring secure access to protected resources.
-   **Full CRUD for Notes**: Logged-in users have complete control over their notes, with the ability to create, read, and delete them.
-   **Responsive & Mobile-First Design**: The user interface is fully responsive and provides an optimal experience on both desktop and mobile devices, closely matching the provided design mockups.
-   **RESTful API**: A well-structured backend API built with Node.js and Express, with clear separation of concerns.
-   **Real-time Email Delivery**: The OTP system uses `nodemailer` with a Gmail App Password to send real emails to users.

---

## Technology Stack

| Category      | Technology                                    |
| :------------ | :-------------------------------------------- |
| **Frontend** | React, TypeScript, Vite, React Router, Axios  |
| **Backend** | Node.js, Express.js, TypeScript, Mongoose     |
| **Database** | MongoDB (via MongoDB Atlas)                   |
| **Auth** | JWT, Google OAuth 2.0, OTP-Generator, Nodemailer |
| **Deployment**| Vercel                                        |

---

## Local Development Setup

To run this project on your local machine, please follow these instructions.

### Prerequisites

-   Node.js (v18 or later recommended)
-   npm (or yarn/pnpm)
-   A free MongoDB Atlas account for the database.
-   Google OAuth 2.0 Credentials from the Google Cloud Console.
-   A Google Account with an "App Password" for sending OTP emails.

### 1. Clone the Repository

```bash
git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
cd your-repo-name

# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file in the `backend` directory and add the following variables:
MONGO_URI=<Your MongoDB Connection String>
JWT_SECRET=<A long, random, secret string for JWT>
GOOGLE_CLIENT_ID=<Your Google Client ID>
GOOGLE_CLIENT_SECRET=<Your Google Client Secret>
EMAIL_USER=<Your Gmail address for sending OTPs>
EMAIL_PASS=<Your 16-character Gmail App Password>

# Start the backend server (it will run on http://localhost:3001)
npm run dev

# In a new terminal, navigate to the frontend directory from the root
cd frontend

# Install dependencies
npm install

# Create a .env.local file in the `frontend` directory and add the following variables:
VITE_GOOGLE_CLIENT_ID=<Your Google Client ID>
VITE_API_BASE_URL=http://localhost:3001/api

# Start the frontend development server (it will run on http://localhost:5173 or similar)
npm run dev


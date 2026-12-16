# Acorn Lab 🌰

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-green)

A full-stack social platform for sharing thoughts and discussing them through live comments, built with React, Express, PostgreSQL, and Socket.IO.

## Live demo

- **Web app:** [acorn-lab-frontend.vercel.app](https://acorn-lab-frontend.vercel.app)
- **API:** [acorn-lab-backend.vercel.app](https://acorn-lab-backend.vercel.app)

## Features

- JWT access and refresh tokens with token rotation and HTTP-only cookies.
- Sign up, sign in, profile management, and protected routes.
- Create and browse thoughts, including filtering thoughts by their author.
- Real-time comments with emoji support and automatic comment refresh.
- Avatar uploads through S3-compatible object storage.
- PostgreSQL persistence, password hashing, rate limiting, Helmet, and input validation.
- Dark mode and Google authentication support.

## Tech stack

**Frontend:** React, Vite, JavaScript, CSS Modules, Axios, React Router, Socket.IO client  
**Backend:** Node.js, Express, PostgreSQL, Socket.IO  
**Storage and auth:** S3-compatible storage, JWT, bcrypt, Google OAuth

## Getting started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL
- Credentials for any integrations you plan to use (Google OAuth, S3-compatible storage, and MailerSend)

### Clone and install

```bash
git clone https://github.com/acornCore-2000/acorn-lab.git
cd acorn-lab

cd backend
npm ci
cp .env.example .env
cd ../frontend
npm ci
cp .env.example .env
```

### Configure the database and backend

Create a PostgreSQL database, then apply the schema from the repository root:

```bash
psql -U postgres -d YOUR_DATABASE_NAME -f backend/db/schema.sql
```

Set the backend values in `backend/.env`, including the connection string required by the database pool:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/YOUR_DATABASE_NAME
JWT_ACCESS_SECRET=YOUR_ACCESS_SECRET
JWT_REFRESH_SECRET=YOUR_REFRESH_SECRET
S3_BUCKET_NAME=YOUR_S3_BUCKET
S3_ENDPOINT=YOUR_S3_ENDPOINT
S3_ACCESS_KEY=YOUR_S3_ACCESS_KEY
S3_SECRET_KEY=YOUR_S3_SECRET_KEY
MAILERSEND_API_KEY=YOUR_MAILERSEND_API_KEY
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET
```

Keep the other backend settings from `.env.example` and provide real integration credentials for features you use. Never commit `.env` files.

### Configure the frontend and run

Set `frontend/.env` to use your local API and Google OAuth client ID:

```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
```

Start the backend and frontend in separate terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Vite prints the local frontend URL (usually `http://localhost:5173`); the backend listens on port `5000`.

## Screenshots

<p align="center">
  <a href="screenshots/posts.png"><img src="screenshots/posts.png" alt="Posts page" width="140" height="280"></a>
  <a href="screenshots/profile.png"><img src="screenshots/profile.png" alt="User profile page" width="140" height="280"></a>
  <a href="screenshots/comment-section.png"><img src="screenshots/comment-section.png" alt="Comments section" width="140" height="280"></a>
  <a href="screenshots/login-page.png"><img src="screenshots/login-page.png" alt="Login page" width="140" height="280"></a>
  <a href="screenshots/mobile-view.png"><img src="screenshots/mobile-view.png" alt="Mobile view" width="140" height="280"></a>
</p>

<p align="center">Click an image to view it in full size.</p>

## License

This project is available under the MIT License.

# TRIM URL Shortener

A clean link redirection platform with Redis caching, analytics, and user authentication.

## Screenshot

![TRIM Screenshot](frontend/src/assets/hero.png)

## Project Structure

- `backend/` - Express API, MongoDB models, Redis cache, authentication, and URL redirect controller.
- `frontend/` - React app built with Vite, login/auth flow, dashboard, URL form, and statistics.

## Features

- User registration and login
- URL shortening and redirect
- URL analytics and stats display
- Redis caching for faster redirects
- Simple, modern frontend UI

## Setup

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Notes

- Make sure MongoDB and Redis are running before starting the backend.
- Add your environment variables in the backend config files.

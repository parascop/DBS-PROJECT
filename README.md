# Student Achievement & Project Showcase Portal

Minimal MERN stack platform where students publish projects in a social-style feed, like posts, filter by stack/category, and route submissions through admin approval.

## Tech Stack

- MongoDB + Mongoose
- Express.js + Node.js
- React + Vite
- Tailwind CSS

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend env file is already created at `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_showcase
JWT_SECRET=supersecretkey
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend env file is already created at `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Features

- JWT auth with signup, login, and profile session restore
- Project CRUD with owner edit/delete
- Like and unlike actions
- Search and sidebar filtering
- Admin moderation with pending, approved, and rejected states
- Responsive clean UI with rounded cards, soft shadows, and tag pills

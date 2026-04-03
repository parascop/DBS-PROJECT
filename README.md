# Departmental Hall of Fame

Departmental Hall of Fame is a three-tier academic archive for documenting, validating, and discovering student technical achievements. It combines:

- A React frontend for profiles, search, analytics, and admin review
- A FastAPI backend for authentication, project workflows, and reporting
- A MySQL-ready relational schema with more than five connected tables

## Monorepo Structure

```text
backend/   FastAPI application
frontend/  React + Vite client
docs/      Architecture and project notes
```

## Team Goal

This project is designed as a department-level archive where:

- Students create professional profiles and submit technical projects
- Admins or faculty verify projects before they go live
- Anyone can discover achievements by batch, category, or tech stack
- The department gets a searchable record of innovation over time

## Features

- Secure student and admin login with JWT authentication
- Student profiles with batch, bio, skills, and social links
- Project submission with tech stacks, categories, GitHub/demo links, and approval flow
- Admin moderation dashboard to verify or reject submissions
- Discovery tools to search by batch, category, and technology
- Analytics for approval counts, trending stacks, and active batches
- Hall of Fame style likes/validation tracking

## Database Design

The schema uses these main tables:

1. `students`
2. `projects`
3. `tech_stacks`
4. `categories`
5. `project_tech_stacks`
6. `project_categories`
7. `project_likes`

This exceeds the five-table requirement while keeping relationships normalized.

## Quick Start

## Before You Run

You need:

- Python 3.9 or newer
- Node.js LTS with `npm`

If `npm` is missing, install Node.js from [nodejs.org](https://nodejs.org).

### Backend

```bash
cd "/Users/paras/Documents/New project/backend"
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Edit `.env` and make sure it contains:

```env
DATABASE_URL=sqlite:///./hall_of_fame.db
```

Then seed demo users and start the backend:

```bash
python -m app.db.seed_data
uvicorn app.main:app --reload
```

### Frontend

```bash
cd "/Users/paras/Documents/New project/frontend"
npm install
cp .env.example .env
npm run dev
```

## Open in Browser

- Frontend: `http://localhost:5173`
- Backend docs: `http://localhost:8000/docs`

Sample logins after seeding:

- `admin@department.edu` / `admin123`
- `aarav@department.edu` / `student123`

## How Teammates Should Work

1. One person can focus on the backend in [backend/app](/Users/paras/Documents/New%20project/backend/app).
2. One person can focus on the frontend in [frontend/src](/Users/paras/Documents/New%20project/frontend/src).
3. One person can improve documentation, testing, and final presentation materials in [docs](/Users/paras/Documents/New%20project/docs).

Suggested ownership split:

- Auth and profiles
- Project submission and admin verification
- Discovery, analytics, and final UI polish

## Default Roles

- `student`: submit projects, edit profile, view discoveries
- `admin`: review projects, approve/reject entries, monitor analytics

## Sharing With The Group

Use GitHub for collaboration:

```bash
cd "/Users/paras/Documents/New project"
git status
git add .
git commit -m "Initial project scaffold"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

If the remote already exists, skip the `git remote add origin ...` step.

## Docs

- [Architecture overview](/Users/paras/Documents/New%20project/docs/architecture.md)

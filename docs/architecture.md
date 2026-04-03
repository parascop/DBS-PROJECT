# Architecture Overview

## Layered Design

```mermaid
flowchart LR
    A["React Frontend"] --> B["FastAPI Backend"]
    B --> C["Auth Service"]
    B --> D["Project Service"]
    B --> E["Analytics Service"]
    C --> F["MySQL Database"]
    D --> F
    E --> F
```

## Module Breakdown

- Auth & Security: JWT login, role-aware authorization, password hashing
- Student Module: profile updates, project submission, personal portfolio
- Admin Module: submission moderation and publication workflow
- Discovery Module: filtering by batch, category, and tech stack
- Analytics Module: batch activity, stack popularity, approval insights

## Suggested Deployment

- Frontend: Vercel, Netlify, or any static host
- Backend: Render, Railway, or an institution-managed VM
- Database: MySQL 8+


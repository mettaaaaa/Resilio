# Resilio

Resilio is a career and financial resilience platform for people preparing for job uncertainty or recovering from a layoff. It helps users assess career readiness, estimate financial runway, explore career paths, find job matches, build reskilling plans, and track post-layoff goals.

## Features

- **Career Resilience Assessment** — scores skill relevance, industry outlook, automation exposure, learning habits, and professional network.
- **Financial Runway Simulator** — compares job-loss, salary-cut, and delayed-hire scenarios.
- **Career Transition Mapping** — recommends alternative roles and highlights skill gaps.
- **Financial-Aware Job Matching** — ranks job listings against profile skills and minimum salary preference.
- **Reskilling Roadmap** — generates learning milestones and tracks completion.
- **Post-Layoff Planner** — tracks budgets, job-search goals, and applications.

## Tech stack

- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Node.js, Express, TypeScript, Zod, JWT
- Database: PostgreSQL with Prisma ORM
- Local database: Docker Compose

## Repository layout

```text
Backend/
  prisma/           Prisma schema and migrations
  src/config/       Environment and Prisma setup
  src/features/     Auth and product feature modules
  src/routes/       Health and API route tests
  docs/api.md       API endpoints and request contracts
Frontend/
  src/api/          Shared HTTP client
  src/components/   Pages and interface components
```

## Prerequisites

Install Node.js with npm and Docker Desktop. Start Docker Desktop before starting the local PostgreSQL database.

## Run locally

### 1. Configure the backend

In PowerShell, open the backend folder and create your local environment file:

```powershell
cd Backend
Copy-Item .env.example .env
```

Edit `Backend/.env` and set your local database password and a private JWT secret of at least 32 characters. The password in `DATABASE_URL` must match `POSTGRES_PASSWORD`. `GEMINI_API_KEY` is optional unless you enable the AI service. Do not commit `.env` or share its secrets.

### 2. Start PostgreSQL and prepare the schema

Run these commands from the `Backend` folder:

```powershell
docker compose up -d db
npm install
npm run db:generate
npx prisma migrate dev
```

Check that the database container is healthy with:

```powershell
docker compose ps
```

### 3. Start the backend

In the `Backend` folder:

```powershell
npm run dev
```

The API listens at `http://localhost:3000/api`. The health endpoint is `http://localhost:3000/api/health`.

### 4. Start the frontend

Open a second PowerShell window from the repository root:

```powershell
cd Frontend
npm install
npm run dev
```

Vite prints the local frontend address, usually `http://localhost:5173`. The frontend API client defaults to `http://localhost:3000/api`. To use another backend address, set `VITE_API_BASE_URL` in a Frontend environment file, for example:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

The backend `CORS_ORIGIN` setting must include the frontend's origin.

## Tests and builds

Run backend checks from `Backend`:

```powershell
npm test
npm run build
```

Database-dependent checks are separate:

```powershell
npm run test:db
npm run test:integration
```

These require a running PostgreSQL database with valid credentials and migrations applied. The integration test creates temporary test records and removes them afterward.

Run the frontend production build from `Frontend`:

```powershell
npm run build
```

## API documentation

See [`Backend/docs/api.md`](Backend/docs/api.md) for endpoint paths, authentication requirements, request examples, response formats, and integration notes.

## Deployment configuration

Before deployment, configure the frontend's `VITE_API_BASE_URL` to the deployed backend URL ending in `/api`. Set the backend's `CORS_ORIGIN` to the deployed frontend origin, provide production secrets through the hosting environment, and apply Prisma migrations to the deployed database. Never use the example development credentials in production.

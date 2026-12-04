# Resilio Backend API Guide

This guide describes the routes currently mounted by the backend. It is for the frontend integration work in Phase 7.

## Base URL

Local development: `http://localhost:3000/api`

For deployment, replace the host with the deployed backend URL and keep the `/api` prefix. The backend port and allowed frontend origins are configured through environment variables.

All request bodies are JSON. Send `Content-Type: application/json` when a request has a body.

## Authentication

`POST /auth/register` and `POST /auth/login` are public. Other endpoints in this guide require a JWT in this header:

```http
Authorization: Bearer <token>
```

A successful register or login response includes the token at `data.token`. Send that token with authenticated requests. The token identifies the user; feature records and profile data are scoped to that user.

## Response conventions

Successful response:

```json
{
  "status": "success",
  "data": {}
}
```

Error response:

```json
{
  "status": "error",
  "message": "Description of the error"
}
```

Invalid JSON fields return HTTP `400` with `message: "Validation failed"` and an `errors` array. Missing or invalid tokens return HTTP `401`. An unknown route returns HTTP `404`. A database connection failure at the database health endpoint returns HTTP `503`.

## Endpoint index

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | No | Check server availability |
| GET | `/health/db` | No | Check database connectivity |
| POST | `/auth/register` | No | Create a user account |
| POST | `/auth/login` | No | Sign in and receive a token |
| GET | `/auth/me` | Yes | Get the authenticated user |
| GET | `/profile` | Yes | Get the authenticated user's profile |
| PUT | `/profile` | Yes | Create or update the profile |
| GET | `/career-assessments` | Yes | List saved assessments |
| POST | `/career-assessments` | Yes | Calculate and save an assessment |
| GET | `/financial-simulations` | Yes | List saved simulations |
| POST | `/financial-simulations` | Yes | Calculate and save a simulation |
| GET | `/career-transitions` | Yes | List saved transitions |
| POST | `/career-transitions` | Yes | Save a transition |
| GET | `/career-transitions/recommendations` | Yes | Recommend roles from profile skills |
| GET | `/jobs` | Yes | List jobs with match information |
| GET | `/jobs?meetsMinSalary=true` | Yes | Filter jobs to those meeting profile minimum salary |
| POST | `/jobs` | Yes | Create a job listing |
| PUT | `/jobs/:jobId/interaction` | Yes | Save or update saved/applied status |
| GET | `/reskilling-roadmaps` | Yes | List saved roadmaps |
| POST | `/reskilling-roadmaps` | Yes | Save a roadmap |
| POST | `/reskilling-roadmaps/generate` | Yes | Generate a roadmap draft |
| PATCH | `/reskilling-roadmaps/milestones/:milestoneId` | Yes | Update milestone completion |
| GET | `/post-layoff` | Yes | Get the user's plan |
| POST | `/post-layoff` | Yes | Create a plan with budgets, goals, and applications |
| POST | `/post-layoff/applications` | Yes | Add an application to the plan |
| POST | `/post-layoff/budgets` | Yes | Add a budget item to the plan |
| POST | `/post-layoff/goals` | Yes | Add a job-search goal to the plan |
| PATCH | `/post-layoff/applications/:applicationId` | Yes | Update an application |
| PATCH | `/post-layoff/budgets/:budgetId` | Yes | Update actual spending for a budget item |
| PATCH | `/post-layoff/goals/:goalId` | Yes | Update a goal target or progress value |
| DELETE | `/post-layoff/applications/:applicationId` | Yes | Delete an application |

Prefix each endpoint with `/api` when calling it, e.g. `GET http://localhost:3000/api/profile`.

## Request examples

### Register and login

`POST /auth/register`

```json
{
  "name": "Alex Pratama",
  "email": "alex@example.com",
  "password": "at-least-8-characters"
}
```

`POST /auth/login`

```json
{
  "email": "alex@example.com",
  "password": "at-least-1-character"
}
```

Both responses return `{ "status": "success", "data": { "user": {}, "token": "..." } }`.

### Profile

`PUT /profile`

```json
{
  "currentRole": "Operations Analyst",
  "skills": ["Excel", "SQL", "Process Improvement"],
  "yearsExperience": 6,
  "minSalary": 10000000
}
```

`currentRole` may be omitted or `null`; `skills` is an array of up to 50 non-empty strings; `yearsExperience` is an integer from 0 to 60; `minSalary` is a non-negative number.

### Career resilience assessment

`POST /career-assessments`

```json
{
  "skillRelevance": 4,
  "industryOutlook": "stable",
  "automationExposure": "medium",
  "learningHabit": "regular",
  "professionalNetwork": 3
}
```

Ratings must be integers 1–5. `industryOutlook` is `growing`, `stable`, or `declining`; `automationExposure` is `low`, `medium`, or `high`; `learningHabit` is `regular`, `occasional`, or `rare`. The response includes the calculated score, level, summary, and vulnerabilities.

### Financial runway simulation

`POST /financial-simulations`

```json
{
  "scenario": "job-loss",
  "savings": 44000000,
  "emergencyFund": 18000000,
  "monthlyIncome": 11500000,
  "severance": 12000000,
  "essentialExpenses": 5500000,
  "nonessentialExpenses": 1500000,
  "debtPayments": 1000000
}
```

`scenario` is `job-loss`, `salary-cut`, or `delayed`. For `salary-cut`, include `cutPercentage` (0–100); for `delayed`, include integer `delayMonths` (0 or greater). The response includes calculated runway and a monthly projection.

### Career transition

`GET /career-transitions/recommendations` uses the authenticated user's profile skills and returns recommendations. Save a recommendation with `POST /career-transitions`:

```json
{
  "targetRole": "Business Analyst",
  "skillCompatibility": 85,
  "salaryRange": "Rp 9.000.000 - Rp 14.000.000 / month",
  "skillGaps": "SQL, BPMN, User Stories",
  "estimatedTrainingCost": 1200000,
  "estimatedDuration": "3-4 months",
  "industryDemand": "High"
}
```

### Job matching

`POST /jobs`

```json
{
  "title": "Business Analyst",
  "company": "Example Company",
  "location": "Jakarta",
  "arrangement": "Hybrid",
  "type": "Full-time",
  "level": "Mid-level",
  "minSalary": 9000000,
  "maxSalary": 14000000,
  "salaryType": "Monthly",
  "description": "Analyze business processes and recommend improvements.",
  "skills": ["SQL", "Excel", "Communication"]
}
```

`arrangement` must be `Hybrid`, `Remote`, or `On-site`. Update the current user's interaction with `PUT /jobs/:jobId/interaction`:

```json
{
  "saved": true,
  "applied": false
}
```

Either interaction field may be omitted.

### Reskilling roadmap

Generate a draft with `POST /reskilling-roadmaps/generate`:

```json
{
  "targetCareer": "Business Analyst",
  "skillGaps": ["SQL", "BPMN"]
}
```

Save a roadmap with `POST /reskilling-roadmaps` by sending `targetCareer`, `estimatedDuration`, `estimatedCost`, and at least one milestone. Each milestone has `skill`, `objective`, `resource`, `duration`, `cost`, and `priority`; `completed` is optional. Update completion with `PATCH /reskilling-roadmaps/milestones/:milestoneId`:

```json
{
  "completed": true
}
```

### Post-layoff plan

Create a plan with `POST /post-layoff`. `budgets`, `goals`, and `applications` are arrays and may be empty or omitted. Example:

```json
{
  "budgets": [
    { "category": "Housing", "planned": 2500000, "actual": 2500000 }
  ],
  "goals": [
    { "title": "Job Applications", "target": 5, "unit": "/ week", "value": 0 }
  ],
  "applications": []
}
```

Add budget items with `POST /post-layoff/budgets` using `{ "category": "Housing", "planned": 2500000, "actual": 2500000 }`. Add goals with `POST /post-layoff/goals` using `{ "title": "Job Applications", "target": 5, "unit": "/ week", "value": 0 }`.

Update a budget item with `PATCH /post-layoff/budgets/:budgetId` and `{ "actual": 2500000 }`. Update a goal with `PATCH /post-layoff/goals/:goalId` and either or both of `value` and `target` (the target must be a positive integer). These items can only be edited by the owner of the plan.

Add an application with `POST /post-layoff/applications`:

```json
{
  "role": "Business Analyst",
  "company": "Example Company",
  "salary": "Rp 9.000.000 - Rp 12.000.000",
  "status": "Applied"
}
```

Allowed statuses: `Saved`, `Applied`, `In Review`, `Interview`, `Offer`, `Rejected`. `PATCH` accepts any subset of those application fields. `DELETE` returns `{ "data": { "deleted": true } }` on success.

## Frontend integration checklist

1. Configure the frontend API base URL as the deployed backend host plus `/api`.
2. Send JSON requests with `Content-Type: application/json`.
3. After register/login, retain the returned token and send it as `Authorization: Bearer <token>` on protected calls.
4. Load the user's profile before requesting career recommendations or job matches.
5. Handle `400`, `401`, `404`, and `503` responses and show a useful user-facing message.
6. Verify deployed CORS settings allow the deployed frontend origin.
7. Verify the deployed backend database has all Prisma migrations applied before testing data-backed endpoints.

## Current limitations to confirm during integration

- `POST /jobs` currently requires authentication but has no admin-only role check.
- Saved job applications and planner applications are separate records in the current API.
- The API route contracts should be checked against the final frontend fields during integration; this guide reflects the current backend validation schemas.

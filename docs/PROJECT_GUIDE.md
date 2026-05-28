# Project Guide

## 1. What Is This Portal?

A Job Application Tracker Portal is a full-stack web app that helps a user manage the complete job search pipeline. Instead of tracking applications in a messy spreadsheet, the user can log in, add jobs, update stages, record deadlines, add contacts, keep tasks, store resume/cover letter references, and view analytics.

## Problem It Solves

Students and job seekers often apply to many companies at once. They forget which resume they sent, when to follow up, who contacted them, and which stage each company is in. This portal keeps every application organized.

## Why It Is Useful

- Job seekers: clear view of progress and follow-ups.
- Students: placement-ready tracking and a GitHub proof project.
- Placement cells: this can be extended to monitor batches and company drives.
- Recruiters: shows the candidate understands real workflow products.

## Workflow

```text
User login
  -> Add job application
  -> Save company, role, source, deadline, contacts, documents
  -> Paste JD and extract keywords
  -> Update status
  -> View dashboard
  -> Filter/search applications
  -> Track progress and reminders
```

## 2. Tech Stack Options

### Option A: Easy

- React.js
- Browser localStorage
- Bootstrap

Good for a quick UI demo, but weak as a full-stack proof project.

### Option B: Intermediate

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT authentication
- REST APIs
- CSS or Tailwind/Bootstrap

Best for students because it proves frontend, backend, database, auth, and API integration.

### Option C: Advanced

- MERN with TypeScript
- Redux Toolkit
- File upload to Cloudinary/S3
- Email reminder jobs
- Docker
- CI/CD
- Deployment on Render/Vercel

Great future upgrade after the course submission.

## 3. Architecture

```text
Frontend
  Login/Register
  Dashboard
  Add/Edit Application Form
  Application List
  Filters/Search

Backend
  Auth APIs
  Job CRUD APIs
  Keyword Extraction API
  Analytics API
  JWT Middleware
  Error Middleware

Database
  users
  jobapplications
```

## API Flow

```text
React form -> Axios request -> Express route -> JWT middleware -> Controller -> Mongoose model -> MongoDB -> JSON response
```

## Database Flow

```text
User registers -> users collection
User adds job -> jobapplications collection with user ObjectId
Dashboard loads -> backend aggregates user's applications
```

## 4. Phase-Wise Implementation Plan

### Phase 1: Setup

What to do: create client/server folders, initialize npm, add `.gitignore`.

Why: separates frontend and backend cleanly.

Expected output: project starts with installable package files.

Common mistakes: installing dependencies in the wrong folder, committing `node_modules`.

### Phase 2: Frontend Creation

What to do: create Vite React app, routing, pages, components.

Why: the user needs screens before connecting APIs.

Expected output: login, register, dashboard, list, form pages.

Common mistakes: hardcoding API URLs everywhere instead of using one Axios service.

### Phase 3: Backend Setup

What to do: create Express server, routes, controllers, middleware.

Why: keeps business logic organized.

Expected output: API server with health route.

Common mistakes: putting all code inside `server.js`.

### Phase 4: MongoDB Connection

What to do: add Mongoose connection and schemas.

Why: application data must persist.

Expected output: successful MongoDB connection log.

Common mistakes: wrong MongoDB URI, MongoDB service not running.

### Phase 5: Authentication

What to do: register, login, password hashing, JWT middleware.

Why: each user should see only their applications.

Expected output: protected APIs require Bearer token.

Common mistakes: storing plain passwords, forgetting JWT secret.

### Phase 6: Job Application CRUD

What to do: create, read, update, delete job applications.

Why: this is the core portal workflow.

Expected output: user can manage applications end to end.

Common mistakes: not filtering by logged-in user.

### Phase 7: Dashboard And Filters

What to do: add analytics route, status filter, search.

Why: users need quick insights, not only raw records.

Expected output: funnel, response rate, offer rate, list filters.

Common mistakes: calculating analytics on frontend after fetching all users' data.

### Phase 8: UI Polishing

What to do: responsive layout, badges, cards, useful empty states.

Why: GitHub screenshots and demos should look professional.

Expected output: clean desktop and mobile UI.

Common mistakes: unreadable colors, cramped forms, missing loading states.

### Phase 9: Testing

What to do: test auth, CRUD, filters, analytics, keyword route.

Why: proves the project works.

Expected output: Postman screenshots and manual test checklist.

Common mistakes: testing only happy paths.

### Phase 10: GitHub Upload

What to do: add README, screenshots, commits, repo tags.

Why: recruiters judge projects by presentation too.

Expected output: polished public repository.

Common mistakes: uploading `.env`, missing run instructions.


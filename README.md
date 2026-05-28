# Job Application Tracker Portal

A full-stack MERN portal for students and job seekers to track job applications, stages, tasks, contacts, resumes, cover letters, reminders, analytics, and JD keywords for resume tailoring.

## Problem Statement

Students often apply to many companies through LinkedIn, campus placements, referrals, and company websites. Without a tracker, they forget deadlines, lose recruiter contacts, miss follow-ups, and cannot measure their job-search funnel.

This project solves that by giving every user a private dashboard for the complete workflow:

`login -> add job application -> update status -> view dashboard -> filter/search applications -> track progress`

## Simple Explanation

The Job Application Tracker Portal is like a personal CRM for job hunting. A user can register, add a company and role, mark the stage as Applied, OA, Interview, Offer, or Rejected, save reminders, add tasks, store contact details, and paste a job description to get keywords for resume tailoring.

## Technical Explanation

This is a MERN stack application. React handles the client UI and protected routes. Express exposes REST APIs. MongoDB stores users and job applications. Mongoose defines schemas and relationships. JWT protects private routes. The backend calculates funnel analytics and extracts useful keywords from job descriptions.

## Who It Helps

- Job seekers: organize applications, reminders, resumes, contacts, and outcomes.
- Students: track campus placement progress and prove full-stack skills.
- Placement cells: understand student application pipelines if extended to admin mode.
- Recruiters: see that the developer can build practical workflow software.

## Features

- User registration and login with JWT authentication
- Add, edit, delete, search, and filter applications
- Stage tracking: Applied, OA, Interview, Offer, Rejected
- Dashboard analytics: total applications, active applications, response rate, offer rate
- Funnel visualization by stage
- Tasks per application
- Recruiter/contact tracking
- Resume and cover letter name/link storage per application
- Reminders and interview dates
- Smart JD keyword extraction for resume tailoring
- Seed data for virtual simulation
- GitHub-ready documentation and `.env.example`

## Tech Stack Options

| Option | Stack | Best For |
| --- | --- | --- |
| A: Easy | React, localStorage, Bootstrap | Very quick frontend-only demo |
| B: Intermediate | React, Node, Express, MongoDB, Mongoose, JWT, CSS/Tailwind | Best student full-stack project |
| C: Advanced | MERN, TypeScript, Redux Toolkit, file uploads, email reminders, Docker, CI/CD | Portfolio-plus production version |

Selected option: **Option B**. It is realistic, industry-oriented, and manageable for a Full Stack Development course project.

## Architecture

```text
User Browser
  |
  v
React Client (Vite)
  - Login/Register
  - Dashboard
  - Application Form
  - Application List
  - Filters/Search
  |
  v
Express REST API
  - Auth routes
  - Job CRUD routes
  - Analytics route
  - Keyword extraction route
  - JWT middleware
  |
  v
MongoDB Database
  - users collection
  - jobapplications collection
```

## Folder Structure

```text
Job-Application-Tracker-Portal/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── package.json
├── docs/
├── screenshots/
├── README.md
└── .gitignore
```

## API Endpoints

| Method | Endpoint | Description | Private |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get logged-in user | Yes |
| GET | `/api/jobs` | List applications with filters | Yes |
| POST | `/api/jobs` | Create application | Yes |
| GET | `/api/jobs/:id` | Get application details | Yes |
| PUT | `/api/jobs/:id` | Update application | Yes |
| DELETE | `/api/jobs/:id` | Delete application | Yes |
| GET | `/api/jobs/analytics` | Dashboard metrics | Yes |
| POST | `/api/jobs/keywords` | Extract JD keywords | Yes |

## Installation

### Prerequisites

- Node.js 18+
- MongoDB Community Server or MongoDB Atlas
- Git
- VS Code

### Setup

```bash
git clone https://github.com/your-username/job-application-tracker-portal.git
cd job-application-tracker-portal
npm run install:all
```

Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

For Windows PowerShell:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/job_application_tracker
JWT_SECRET=replace-this-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Run MongoDB locally or set `MONGO_URI` to MongoDB Atlas.

Seed demo data:

```bash
npm run seed
```

Run the full project:

```bash
npm run dev
```

Expected URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- API health: `http://localhost:5000/api/health`

Demo login after seeding:

```text
Email: student@example.com
Password: password123
```

## Virtual Simulation

1. Register a new student account or seed demo data.
2. Add applications for Infosys, TCS, Zoho, Razorpay, or your own target companies.
3. Use stages: Applied, OA, Interview, Offer, Rejected.
4. Add interview dates, reminders, recruiter contacts, and tasks.
5. Paste a job description and review extracted keywords.
6. Filter by Interview or Offer.
7. Open the dashboard and observe response rate and funnel counts.

## Screenshots To Capture

Save screenshots in the `screenshots/` folder:

- Register page
- Login page
- Dashboard
- Add application page
- Application list
- Edit status page
- Filter/search result
- MongoDB Compass data screenshot
- Postman/Thunder Client API testing screenshot
- GitHub repository preview

## GitHub Upload Steps

```bash
git init
git add .
git commit -m "Initial MERN job application tracker portal"
git branch -M main
git remote add origin https://github.com/your-username/job-application-tracker-portal.git
git push -u origin main
```

Recommended repository:

- Name: `job-application-tracker-portal`
- Description: `MERN stack portal to track job applications, stages, tasks, contacts, documents, reminders, analytics, and JD keywords.`
- Tags: `mern-stack`, `react`, `nodejs`, `express`, `mongodb`, `jwt-auth`, `full-stack`, `student-project`

Never upload `.env`. Use `.env.example` for public configuration examples.

## Learning Outcomes

- Building protected React routes
- Designing MongoDB schemas with nested documents
- Creating REST APIs with Express
- Implementing JWT authentication
- Connecting frontend and backend with Axios
- Calculating analytics from database records
- Building search and filter workflows
- Writing GitHub-ready documentation

## Interview Short Answer

“My project is a Job Application Tracker Portal built with the MERN stack. It helps students track job applications from Applied to OA, Interview, Offer, or Rejected. Users can save tasks, recruiter contacts, reminders, resumes, cover letters, and job descriptions. The dashboard shows funnel analytics and response rate, while the backend extracts job-description keywords to help tailor resumes. It demonstrates authentication, CRUD APIs, database schema design, protected routes, API integration, and practical UI/UX.”

See [docs/INTERVIEW_PREP.md](docs/INTERVIEW_PREP.md) for detailed interview questions and answers.


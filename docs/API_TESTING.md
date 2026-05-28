# API Testing Guide

Use Postman, Thunder Client, or curl.

## 1. Health Check

```http
GET http://localhost:5000/api/health
```

Expected:

```json
{ "status": "ok" }
```

## 2. Register

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json
```

```json
{
  "name": "Aarav Student",
  "email": "aarav@example.com",
  "password": "password123"
}
```

Copy the returned token.

## 3. Login

```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json
```

```json
{
  "email": "aarav@example.com",
  "password": "password123"
}
```

## 4. Create Job Application

```http
POST http://localhost:5000/api/jobs
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

```json
{
  "company": "Google",
  "role": "Software Engineer Intern",
  "location": "Bengaluru",
  "source": "Referral",
  "status": "Applied",
  "priority": "High",
  "jobDescription": "React Node Express MongoDB REST API JavaScript testing Git",
  "tasks": [{ "title": "Ask senior for referral follow-up" }],
  "contacts": [{ "name": "Riya", "role": "Recruiter", "email": "riya@example.com" }]
}
```

## 5. List Jobs

```http
GET http://localhost:5000/api/jobs?status=Applied&search=React
Authorization: Bearer YOUR_TOKEN
```

## 6. Analytics

```http
GET http://localhost:5000/api/jobs/analytics
Authorization: Bearer YOUR_TOKEN
```

## 7. Keyword Extraction

```http
POST http://localhost:5000/api/jobs/keywords
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

```json
{
  "jobDescription": "We need a MERN developer with React, Node.js, Express, MongoDB, JWT, REST APIs, Git, and testing."
}
```


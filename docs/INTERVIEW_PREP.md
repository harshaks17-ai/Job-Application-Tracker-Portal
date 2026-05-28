# Interview Preparation

## 1. Explain your project.

Answer: My project is a Job Application Tracker Portal built using the MERN stack. It helps users track job applications through stages like Applied, OA, Interview, Offer, and Rejected. Users can add tasks, recruiter contacts, reminders, resumes, cover letters, and job descriptions. The dashboard shows funnel analytics, response rate, offer rate, and upcoming reminders. It also extracts keywords from job descriptions to help tailor resumes.

HR explanation: I built it because students apply to many jobs and need an organized way to manage deadlines, follow-ups, and interview progress.

Technical explanation: React manages the UI, Express provides REST APIs, MongoDB stores users and application records, Mongoose defines schemas, and JWT protects private routes.

## 2. Why did you choose the MERN stack?

Answer: MERN lets me use JavaScript across frontend and backend. React is good for dynamic UI, Express is lightweight for APIs, MongoDB fits flexible application data, and Node.js handles server-side logic efficiently.

## 3. How does authentication work?

Answer: During registration, the password is hashed using bcrypt. During login, the server verifies the password and returns a JWT. The frontend stores the token and sends it in the Authorization header for protected APIs.

## 4. How did you design the database?

Answer: I used a `User` collection and a `JobApplication` collection. Each job application stores the user ObjectId, company, role, status, tasks, contacts, documents, reminders, notes, and keywords. This keeps every user's data private and queryable.

## 5. How do you prevent users from seeing others' applications?

Answer: Every protected route uses JWT middleware to identify the logged-in user. CRUD queries include both the application ID and `user: req.user._id`, so a user can only access their own records.

## 6. How is the response rate calculated?

Answer: Response rate is calculated as applications that moved beyond Applied into OA, Interview, or Offer divided by total applications, multiplied by 100.

## 7. What is JD keyword extraction?

Answer: The user pastes a job description. The backend removes common stop words, counts important repeated terms, boosts known technical keywords like React, Node, MongoDB, REST, and JWT, and returns the top keywords for resume tailoring.

## 8. What challenges did you face?

Answer: The main challenge was designing a flexible schema that supports tasks, contacts, documents, reminders, and analytics without making the UI complicated. I solved it by using nested Mongoose schemas and a structured application form.

## 9. How would you improve this project?

Answer: I would add file uploads, email reminders, calendar integration, admin mode for placement cells, Kanban drag-and-drop stages, TypeScript, tests, and deployment with CI/CD.

## 10. What full-stack skills does this project prove?

Answer: It proves React routing and forms, REST API design, Express middleware, MongoDB schema design, JWT authentication, protected data access, analytics calculation, search/filter features, and documentation for GitHub.


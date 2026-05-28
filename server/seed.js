import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import JobApplication from "./models/JobApplication.js";
import { extractKeywords } from "./utils/extractKeywords.js";

dotenv.config();
await connectDB();

const seed = async () => {
  await User.deleteMany({ email: "student@example.com" });
  const user = await User.create({
    name: "Student Demo",
    email: "student@example.com",
    password: "password123"
  });

  const samples = [
    {
      company: "Infosys",
      role: "Frontend Developer Intern",
      location: "Bengaluru",
      source: "Campus",
      status: "Interview",
      priority: "High",
      jobDescription: "React JavaScript HTML CSS REST API frontend internship with testing and Git.",
      interviewDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      nextReminderAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      tasks: [{ title: "Revise React hooks", dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000) }],
      contacts: [{ name: "Priya Sharma", role: "Recruiter", email: "priya@example.com" }],
      documents: { resumeName: "frontend-resume.pdf", coverLetterName: "infosys-cover-letter.pdf" }
    },
    {
      company: "TCS",
      role: "MERN Stack Developer",
      location: "Remote",
      source: "LinkedIn",
      status: "OA",
      priority: "Medium",
      jobDescription: "Node Express MongoDB Mongoose JWT React fullstack developer assessment.",
      nextReminderAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      tasks: [{ title: "Practice JavaScript coding questions", completed: false }]
    },
    {
      company: "Zoho",
      role: "Software Engineer",
      location: "Chennai",
      source: "Company Website",
      status: "Applied",
      priority: "Medium",
      jobDescription: "JavaScript SQL backend API problem solving data structures Git.",
      tasks: [{ title: "Follow up after one week", completed: false }]
    },
    {
      company: "Razorpay",
      role: "Backend Developer Intern",
      location: "Bengaluru",
      source: "Referral",
      status: "Offer",
      priority: "High",
      salaryRange: "INR 35,000/month",
      jobDescription: "Node.js microservices REST API security authentication MongoDB testing Docker."
    }
  ];

  await JobApplication.insertMany(
    samples.map((job) => ({
      ...job,
      user: user._id,
      keywords: extractKeywords(job.jobDescription)
    }))
  );

  console.log("Seed complete: student@example.com / password123");
  await mongoose.connection.close();
};

seed().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});


import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    dueDate: Date,
    completed: { type: Boolean, default: false }
  },
  { _id: true }
);

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    role: { type: String, trim: true },
    email: { type: String, trim: true },
    linkedin: { type: String, trim: true },
    notes: { type: String, trim: true }
  },
  { _id: true }
);

const documentSchema = new mongoose.Schema(
  {
    resumeName: { type: String, trim: true },
    resumeLink: { type: String, trim: true },
    coverLetterName: { type: String, trim: true },
    coverLetterLink: { type: String, trim: true }
  },
  { _id: false }
);

const jobApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    jobUrl: { type: String, trim: true },
    source: {
      type: String,
      enum: ["LinkedIn", "Naukri", "Indeed", "Referral", "Company Website", "Campus", "Other"],
      default: "LinkedIn"
    },
    status: {
      type: String,
      enum: ["Applied", "OA", "Interview", "Offer", "Rejected"],
      default: "Applied",
      index: true
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium"
    },
    appliedDate: { type: Date, default: Date.now },
    deadline: Date,
    nextReminderAt: Date,
    interviewDate: Date,
    salaryRange: { type: String, trim: true },
    jobDescription: { type: String, trim: true },
    keywords: [{ type: String, trim: true }],
    notes: { type: String, trim: true },
    tasks: [taskSchema],
    contacts: [contactSchema],
    documents: { type: documentSchema, default: {} }
  },
  { timestamps: true }
);

jobApplicationSchema.index({ company: "text", role: "text", notes: "text", keywords: "text" });

const JobApplication = mongoose.model("JobApplication", jobApplicationSchema);
export default JobApplication;


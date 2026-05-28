import JobApplication from "../models/JobApplication.js";
import { extractKeywords } from "../utils/extractKeywords.js";

const allowedStatuses = ["Applied", "OA", "Interview", "Offer", "Rejected"];

const addExtractedKeywords = (payload) => {
  const manualKeywords = Array.isArray(payload.keywords) ? payload.keywords : [];
  const extracted = extractKeywords(payload.jobDescription || "");
  return [...new Set([...manualKeywords, ...extracted])].slice(0, 24);
};

export const createJob = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
      user: req.user._id,
      keywords: addExtractedKeywords(req.body)
    };
    const job = await JobApplication.create(payload);
    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
};

export const getJobs = async (req, res, next) => {
  try {
    const { status, search, priority, sort = "-createdAt" } = req.query;
    const query = { user: req.user._id };

    if (status && allowedStatuses.includes(status)) query.status = status;
    if (priority) query.priority = priority;
    if (search) {
      query.$or = [
        { company: { $regex: search, $options: "i" } },
        { role: { $regex: search, $options: "i" } },
        { keywords: { $regex: search, $options: "i" } }
      ];
    }

    const jobs = await JobApplication.find(query).sort(sort);
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, user: req.user._id });
    if (!job) {
      res.status(404);
      throw new Error("Job application not found.");
    }
    res.json(job);
  } catch (error) {
    next(error);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, user: req.user._id });
    if (!job) {
      res.status(404);
      throw new Error("Job application not found.");
    }

    Object.assign(job, req.body);
    if (req.body.jobDescription || req.body.keywords) {
      job.keywords = addExtractedKeywords({ ...job.toObject(), ...req.body });
    }

    const updated = await job.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const job = await JobApplication.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!job) {
      res.status(404);
      throw new Error("Job application not found.");
    }
    res.json({ message: "Job application deleted." });
  } catch (error) {
    next(error);
  }
};

export const getAnalytics = async (req, res, next) => {
  try {
    const jobs = await JobApplication.find({ user: req.user._id });
    const total = jobs.length;
    const byStatus = allowedStatuses.reduce((acc, status) => {
      acc[status] = jobs.filter((job) => job.status === status).length;
      return acc;
    }, {});

    const active = total - byStatus.Rejected;
    const responses = byStatus.OA + byStatus.Interview + byStatus.Offer;
    const responseRate = total ? Math.round((responses / total) * 100) : 0;
    const offerRate = total ? Math.round((byStatus.Offer / total) * 100) : 0;
    const upcomingReminders = jobs
      .filter((job) => job.nextReminderAt && new Date(job.nextReminderAt) >= new Date())
      .sort((a, b) => new Date(a.nextReminderAt) - new Date(b.nextReminderAt))
      .slice(0, 5);

    res.json({
      total,
      active,
      byStatus,
      responseRate,
      offerRate,
      upcomingReminders
    });
  } catch (error) {
    next(error);
  }
};

export const previewKeywords = (req, res) => {
  res.json({ keywords: extractKeywords(req.body.jobDescription || "") });
};


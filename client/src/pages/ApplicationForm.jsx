import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import KeywordPanel from "../components/KeywordPanel.jsx";
import api from "../services/api.js";

const emptyForm = {
  company: "",
  role: "",
  location: "",
  jobUrl: "",
  source: "LinkedIn",
  status: "Applied",
  priority: "Medium",
  appliedDate: "",
  deadline: "",
  nextReminderAt: "",
  interviewDate: "",
  salaryRange: "",
  jobDescription: "",
  notes: "",
  documents: {
    resumeName: "",
    resumeLink: "",
    coverLetterName: "",
    coverLetterLink: ""
  },
  tasksText: "",
  contactsText: ""
};

const dateValue = (value) => (value ? new Date(value).toISOString().slice(0, 10) : "");

const ApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [keywords, setKeywords] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      const { data } = await api.get(`/jobs/${id}`);
      setForm({
        ...emptyForm,
        ...data,
        appliedDate: dateValue(data.appliedDate),
        deadline: dateValue(data.deadline),
        nextReminderAt: dateValue(data.nextReminderAt),
        interviewDate: dateValue(data.interviewDate),
        documents: { ...emptyForm.documents, ...(data.documents || {}) },
        tasksText: (data.tasks || []).map((task) => task.title).join("\n"),
        contactsText: (data.contacts || []).map((contact) => `${contact.name || ""} | ${contact.role || ""} | ${contact.email || ""}`).join("\n")
      });
      setKeywords(data.keywords || []);
    };
    load();
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!form.jobDescription.trim()) {
        setKeywords([]);
        return;
      }
      const { data } = await api.post("/jobs/keywords", { jobDescription: form.jobDescription });
      setKeywords(data.keywords);
    }, 400);
    return () => clearTimeout(timer);
  }, [form.jobDescription]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const updateDocument = (field, value) => {
    setForm((current) => ({ ...current, documents: { ...current.documents, [field]: value } }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const payload = {
      ...form,
      tasks: form.tasksText
        .split("\n")
        .map((title) => title.trim())
        .filter(Boolean)
        .map((title) => ({ title })),
      contacts: form.contactsText
        .split("\n")
        .map((line) => line.split("|").map((part) => part.trim()))
        .filter(([name]) => name)
        .map(([name, role, email]) => ({ name, role, email })),
      keywords
    };

    delete payload.tasksText;
    delete payload.contactsText;
    ["appliedDate", "deadline", "nextReminderAt", "interviewDate"].forEach((field) => {
      if (!payload[field]) delete payload[field];
    });

    try {
      if (id) await api.put(`/jobs/${id}`, payload);
      else await api.post("/jobs", payload);
      navigate("/applications");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save application.");
    }
  };

  return (
    <section className="stack">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{id ? "Edit application" : "New application"}</p>
          <h1>{id ? "Update job progress" : "Add job application"}</h1>
        </div>
      </div>
      <form className="wide-form" onSubmit={handleSubmit}>
        {error && <div className="alert">{error}</div>}
        <div className="form-grid">
          <label>Company<input value={form.company} onChange={(e) => update("company", e.target.value)} required /></label>
          <label>Role<input value={form.role} onChange={(e) => update("role", e.target.value)} required /></label>
          <label>Location<input value={form.location} onChange={(e) => update("location", e.target.value)} /></label>
          <label>Job URL<input value={form.jobUrl} onChange={(e) => update("jobUrl", e.target.value)} /></label>
          <label>
            Source
            <select value={form.source} onChange={(e) => update("source", e.target.value)}>
              <option>LinkedIn</option><option>Naukri</option><option>Indeed</option><option>Referral</option>
              <option>Company Website</option><option>Campus</option><option>Other</option>
            </select>
          </label>
          <label>
            Status
            <select value={form.status} onChange={(e) => update("status", e.target.value)}>
              <option>Applied</option><option>OA</option><option>Interview</option><option>Offer</option><option>Rejected</option>
            </select>
          </label>
          <label>
            Priority
            <select value={form.priority} onChange={(e) => update("priority", e.target.value)}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
          </label>
          <label>Applied Date<input type="date" value={form.appliedDate} onChange={(e) => update("appliedDate", e.target.value)} /></label>
          <label>Deadline<input type="date" value={form.deadline} onChange={(e) => update("deadline", e.target.value)} /></label>
          <label>Reminder<input type="date" value={form.nextReminderAt} onChange={(e) => update("nextReminderAt", e.target.value)} /></label>
          <label>Interview Date<input type="date" value={form.interviewDate} onChange={(e) => update("interviewDate", e.target.value)} /></label>
          <label>Salary Range<input value={form.salaryRange} onChange={(e) => update("salaryRange", e.target.value)} /></label>
        </div>

        <div className="content-grid">
          <label className="full-label">
            Job Description
            <textarea value={form.jobDescription} onChange={(e) => update("jobDescription", e.target.value)} rows="9" />
          </label>
          <section className="panel">
            <h2>JD Keywords</h2>
            <KeywordPanel keywords={keywords} />
          </section>
        </div>

        <div className="form-grid">
          <label>Resume Name<input value={form.documents.resumeName} onChange={(e) => updateDocument("resumeName", e.target.value)} /></label>
          <label>Resume Link<input value={form.documents.resumeLink} onChange={(e) => updateDocument("resumeLink", e.target.value)} /></label>
          <label>Cover Letter Name<input value={form.documents.coverLetterName} onChange={(e) => updateDocument("coverLetterName", e.target.value)} /></label>
          <label>Cover Letter Link<input value={form.documents.coverLetterLink} onChange={(e) => updateDocument("coverLetterLink", e.target.value)} /></label>
        </div>

        <div className="content-grid">
          <label className="full-label">Tasks, one per line<textarea value={form.tasksText} onChange={(e) => update("tasksText", e.target.value)} rows="5" /></label>
          <label className="full-label">Contacts: name | role | email<textarea value={form.contactsText} onChange={(e) => update("contactsText", e.target.value)} rows="5" /></label>
        </div>
        <label className="full-label">Notes<textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows="4" /></label>
        <button className="primary-button" type="submit"><Save size={18} /> Save Application</button>
      </form>
    </section>
  );
};

export default ApplicationForm;

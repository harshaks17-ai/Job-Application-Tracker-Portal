import { Edit, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StageBadge from "../components/StageBadge.jsx";
import api from "../services/api.js";

const Applications = () => {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({ status: "", search: "" });
  const [error, setError] = useState("");

  const loadJobs = async () => {
    try {
      setError("");
      const params = new URLSearchParams();
      if (filters.status) params.append("status", filters.status);
      if (filters.search) params.append("search", filters.search);
      const { data } = await api.get(`/jobs?${params.toString()}`);
      setJobs(data);
    } catch (err) {
      setError("Applications could not load. Start the backend and MongoDB, then refresh.");
    }
  };

  useEffect(() => {
    loadJobs();
  }, [filters.status]);

  const handleSearch = (event) => {
    event.preventDefault();
    loadJobs();
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this job application?");
    if (!confirmed) return;
    await api.delete(`/jobs/${id}`);
    loadJobs();
  };

  return (
    <section className="stack">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Applications</p>
          <h1>Manage your job search</h1>
        </div>
        <Link className="primary-button" to="/applications/new">Add Application</Link>
      </div>

      <form className="filter-row" onSubmit={handleSearch}>
        <label>
          <span>Status</span>
          <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
            <option value="">All stages</option>
            <option>Applied</option>
            <option>OA</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>
        </label>
        <label className="search-field">
          <span>Search</span>
          <input
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            placeholder="Company, role, keyword"
          />
        </label>
        <button className="secondary-button" type="submit"><Search size={18} /> Search</button>
      </form>

      {error && <div className="alert">{error}</div>}
      <div className="application-grid">
        {jobs.map((job) => (
          <article className="job-card" key={job._id}>
            <div className="job-card-header">
              <div>
                <h2>{job.company}</h2>
                <p>{job.role}</p>
              </div>
              <StageBadge status={job.status} />
            </div>
            <div className="meta-grid">
              <span>Source: {job.source}</span>
              <span>Priority: {job.priority}</span>
              <span>Applied: {new Date(job.appliedDate).toLocaleDateString()}</span>
              <span>Reminder: {job.nextReminderAt ? new Date(job.nextReminderAt).toLocaleDateString() : "Not set"}</span>
            </div>
            <div className="keyword-list compact">
              {(job.keywords || []).slice(0, 6).map((keyword) => <span key={keyword}>{keyword}</span>)}
            </div>
            <div className="card-actions">
              <Link className="icon-button" to={`/applications/${job._id}/edit`} aria-label="Edit application">
                <Edit size={18} />
              </Link>
              <button className="icon-button danger" type="button" onClick={() => handleDelete(job._id)} aria-label="Delete application">
                <Trash2 size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {!jobs.length && <p className="muted">No applications found. Add your first one.</p>}
    </section>
  );
};

export default Applications;

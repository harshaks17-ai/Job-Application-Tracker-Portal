import { CalendarClock, Target, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StageBadge from "../components/StageBadge.jsx";
import StatCard from "../components/StatCard.jsx";
import api from "../services/api.js";

const statuses = ["Applied", "OA", "Interview", "Offer", "Rejected"];

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [analyticsRes, jobsRes] = await Promise.all([api.get("/jobs/analytics"), api.get("/jobs?sort=-updatedAt")]);
        setAnalytics(analyticsRes.data);
        setJobs(jobsRes.data.slice(0, 5));
      } catch (err) {
        setError("Dashboard could not load. Start the backend and MongoDB, then refresh.");
      }
    };
    load();
  }, []);

  if (error) return <div className="alert">{error}</div>;
  if (!analytics) return <p className="muted">Loading dashboard...</p>;

  return (
    <section className="stack">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Application pipeline</h1>
        </div>
        <Link className="primary-button" to="/applications/new">
          Add Application
        </Link>
      </div>

      <div className="stat-grid">
        <StatCard label="Total applications" value={analytics.total} hint={`${analytics.active} active`} />
        <StatCard label="Response rate" value={`${analytics.responseRate}%`} hint="OA + Interview + Offer" />
        <StatCard label="Offer rate" value={`${analytics.offerRate}%`} hint="Offers from total" />
        <StatCard label="Upcoming reminders" value={analytics.upcomingReminders.length} hint="Next follow-ups" />
      </div>

      <div className="content-grid">
        <section className="panel">
          <h2><TrendingUp size={20} /> Funnel</h2>
          <div className="funnel">
            {statuses.map((status) => (
              <div key={status}>
                <span>{status}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${analytics.total ? (analytics.byStatus[status] / analytics.total) * 100 : 0}%` }}
                  />
                </div>
                <strong>{analytics.byStatus[status]}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <h2><CalendarClock size={20} /> Reminders</h2>
          {analytics.upcomingReminders.length ? (
            <div className="mini-list">
              {analytics.upcomingReminders.map((job) => (
                <article key={job._id}>
                  <strong>{job.company}</strong>
                  <span>{new Date(job.nextReminderAt).toLocaleDateString()}</span>
                </article>
              ))}
            </div>
          ) : (
            <p className="muted">No upcoming reminders yet.</p>
          )}
        </section>
      </div>

      <section className="panel">
        <h2><Target size={20} /> Recently updated</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Status</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>{job.company}</td>
                  <td>{job.role}</td>
                  <td><StageBadge status={job.status} /></td>
                  <td>{job.priority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
};

export default Dashboard;

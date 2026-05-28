import { LogIn } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "student@example.com", password: "password123" });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <section className="auth-layout">
      <div>
        <p className="eyebrow">Student proof-of-work project</p>
        <h1>Track every application from Applied to Offer.</h1>
        <p className="lead">
          Keep companies, rounds, deadlines, reminders, contacts, resumes, and JD keywords in one focused workspace.
        </p>
      </div>
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <div className="alert">{error}</div>}
        <label>
          Email
          <input
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            type="email"
            required
          />
        </label>
        <label>
          Password
          <input
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            type="password"
            required
          />
        </label>
        <button className="primary-button" type="submit">
          <LogIn size={18} /> Login
        </button>
        <p className="muted">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </section>
  );
};

export default Login;


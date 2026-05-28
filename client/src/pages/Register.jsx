import { UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await register(form.name, form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <section className="auth-layout">
      <div>
        <p className="eyebrow">Build your placement pipeline</p>
        <h1>A portfolio project that solves a real student problem.</h1>
        <p className="lead">
          Register, add applications, update stages, and show recruiters a practical MERN stack workflow.
        </p>
      </div>
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        {error && <div className="alert">{error}</div>}
        <label>
          Name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </label>
        <label>
          Email
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" required />
        </label>
        <label>
          Password
          <input
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            type="password"
            minLength="6"
            required
          />
        </label>
        <button className="primary-button" type="submit">
          <UserPlus size={18} /> Register
        </button>
        <p className="muted">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
};

export default Register;


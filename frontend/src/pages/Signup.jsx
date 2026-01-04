import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState({ loading: false, error: "", success: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: "", success: "" });
    try {
      await api.post("/api/auth/signup", form);
      setStatus({
        loading: false,
        error: "",
        success: "Signup successful. Check your email for verification."
      });
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setStatus({
        loading: false,
        error: err.response?.data?.message || "Signup failed",
        success: ""
      });
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button className="btn-primary" type="submit" disabled={status.loading}>
          {status.loading ? "Signing up..." : "Sign Up"}
        </button>
      </form>
      {status.loading && <Loader />}
      {status.error && <p className="error">{status.error}</p>}
      {status.success && <p className="success">{status.success}</p>}
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Signup;

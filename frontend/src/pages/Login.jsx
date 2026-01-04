import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ loading: false, error: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: "" });
    try {
      const { data } = await api.post("/api/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setStatus({
        loading: false,
        error: err.response?.data?.message || "Login failed"
      });
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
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
          {status.loading ? "Logging in..." : "Login"}
        </button>
      </form>
      {status.loading && <Loader />}
      {status.error && <p className="error">{status.error}</p>}
      <p>
        No account? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
};

export default Login;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../services/AuthContext";
import logo from "../assets/logo.png";

function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", form);
      login(res.data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)" }}
    >
      <div className="card border-0 shadow-lg p-5 rounded-4" style={{ width: "100%", maxWidth: "420px" }}>
        <div className="text-center mb-4">
          <img src={logo} alt="RMI" height="60" />
          <h4 className="fw-bold mt-3" style={{ color: "#1a1a2e" }}>Admin Login</h4>
          <p className="text-muted small">Ritvik Metal Impex Dashboard</p>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              placeholder="admin@example.com"
            />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="btn w-100 fw-bold"
            style={{ backgroundColor: "#1a1a2e", color: "#c8a951" }}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="text-center text-muted small mt-4 mb-0">
          Default: admin@rmi.com / admin123
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;

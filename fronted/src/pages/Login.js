import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { user, login, register, logout } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please fill in email and password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (mode === "register" && !name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "login") {
        await login(email.trim(), password);
      } else {
        await register(name.trim(), email.trim(), password);
      }
      navigate("/orders");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (user) {
    return (
      <div className="container py-5">
        <div className="card shadow border-0 p-4 mx-auto text-center" style={{ maxWidth: 420 }}>
          <h2 className="fw-bold mb-3">Welcome, {user.name}</h2>
          <p className="text-muted">{user.email}</p>
          <button type="button" className="btn btn-outline-danger" onClick={logout}>
            Log out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow border-0 p-4 mx-auto" style={{ maxWidth: 420 }}>
        <ul className="nav nav-pills nav-fill mb-4">
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${mode === "login" ? "active" : ""}`}
              onClick={() => setMode("login")}
            >
              Login
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${mode === "register" ? "active" : ""}`}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </li>
        </ul>

        <h2 className="text-center mb-3">{mode === "login" ? "Sign In" : "Create Account"}</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-warning w-100 btn-lg" disabled={submitting}>
            {submitting ? "Please wait…" : mode === "login" ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;

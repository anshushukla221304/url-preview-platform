import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup, login, fetchMe } from "../api";
import { useAuth } from "../AuthContext.jsx";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await signup(email, password);

      const { access_token } = await login(email, password);
      localStorage.setItem("token", access_token);

      const me = await fetchMe();
      loginUser(access_token, me);

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create Account 🚀</h1>

        <p className="subtitle">
          Join URL Preview and start saving your favorite links.
        </p>

        {error && <div className="error">{error}</div>}

        <label>
          Email
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
        </label>

        <button type="submit" disabled={submitting}>
          {submitting ? "Creating Account..." : "Create Account"}
        </button>

        <p className="switch">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </form>
    </div>
  );
}

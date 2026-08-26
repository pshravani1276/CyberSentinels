import { useState } from "react";
import ThreatChart from "../components/ThreatChart";

export default function SignupPage({ onBack, onLogin }) {
  const [form, setForm] = useState({
    name: "",
    institution: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  function handleSubmit(event) {
    event.preventDefault();

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage("Deployment request received securely.");
  }

  return (
    <main className="login-page signup-page">
      <button type="button" className="back-to-site" onClick={onBack}>
        ← BACK TO WEBSITE
      </button>

      <section className="hero-section">
        <div className="login-brand">
          <span className="logo-mark">
            <i />
            <i />
            <i />
          </span>
          <span className="logo-name">
            CyberSentinels<span />
          </span>
        </div>

        <div className="hero-content">
          <div className="system-status">
            <span className="status-dot" />
            ENDPOINT SECURITY / SYSTEM ONLINE
          </div>

          <h1>
            Build a safer
            <br />
            endpoint,
            <br />
            <span id="ntl">before the</span>
            <br />
            <span id="th">first alert.</span>
          </h1>

          <p className="hero-description">
            Create your CyberSentinels workspace and give your team one
            explainable view of endpoint risk before an attack spreads.
          </p>

          <ThreatChart />

          <div className="process-bar">
            <div><span>01</span> CONNECT</div>
            <div><span>02</span> MONITOR</div>
            <div><span>03</span> RESPOND</div>
          </div>
        </div>
      </section>

      <section className="login-section signup-section">
        <div className="login-container">
          <div className="admin-label">
            <span className="status-dot" />
            NEW WORKSPACE SETUP
          </div>

          <h2>Create your workspace.</h2>
          <p className="login-description">
            Set up your institution's security console and start monitoring
            every endpoint with explainable signals.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="signup-fields">
              <div className="signup-field">
                <label htmlFor="signup-name">FULL NAME</label>
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={updateField}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="signup-field">
                <label htmlFor="signup-institution">INSTITUTION</label>
                <input
                  id="signup-institution"
                  name="institution"
                  type="text"
                  value={form.institution}
                  onChange={updateField}
                  placeholder="Institution or company"
                  required
                />
              </div>
            </div>

            <div className="input-group signup-email-field">
              <label htmlFor="signup-email">WORK EMAIL</label>
              <input
                id="signup-email"
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                placeholder="you@institution.edu"
                required
              />
            </div>

            <div className="signup-fields signup-password-fields">
              <div className="signup-field">
                <label htmlFor="signup-password">PASSWORD</label>
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={updateField}
                  placeholder="Create a password"
                  required
                  minLength={8}
                />
              </div>

              <div className="signup-field">
                <label htmlFor="signup-confirm-password">CONFIRM</label>
                <input
                  id="signup-confirm-password"
                  name="confirmPassword"
                  type="password"
                  value={form.confirmPassword}
                  onChange={updateField}
                  placeholder="Repeat password"
                  required
                  minLength={8}
                />
              </div>
            </div>

            <label className="remember-row signup-agreement">
              <input type="checkbox" required />
              <span className="custom-checkbox" />
              I agree to the workspace terms
            </label>

            <button className="login-button" type="submit">
              CREATE WORKSPACE →
            </button>
          </form>

          {message && <div className="login-message">{message}</div>}

          <p className="deployment signup-switch">
            Already have access?
            <button type="button" onClick={onLogin}>
              Sign in
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}

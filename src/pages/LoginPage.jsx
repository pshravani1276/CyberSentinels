import { useState } from "react";
import ThreatChart from "../components/ThreatChart";

export default function LoginPage({ onBack, onSignup }) {
  const [email, setEmail] = useState("admin@cybersentinels.dev");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!password) {
      setMessage("Please enter your password.");
      return;
    }

    setMessage("Signing in securely...");
  }

  return (
    <main className="login-page">

      {/* BACK TO WEBSITE */}
      <button
        type="button"
        className="back-to-site"
        onClick={onBack}
      >
        ← BACK TO WEBSITE
      </button>

      {/* ================================
          LEFT SIDE
      ================================= */}

      <section className="hero-section">

        {/* TOP LEFT LOGO — SAME AS NAVBAR */}
        <div className="login-brand">

          <span className="logo-mark">
            <i></i>
            <i></i>
            <i></i>
          </span>

          <span className="logo-name">
            CyberSentinels<span></span>
          </span>

        </div>


        <div className="hero-content">

          {/* SYSTEM STATUS */}
          <div className="system-status">
            <span className="status-dot" />
            ENDPOINT SECURITY / SYSTEM ONLINE
          </div>


          {/* MAIN HEADING */}
          <h1>
            Catch the first
            <br />
            ten files,
            <br />
            <span id="ntl">not the last</span>
            <br />
            <span id="th">ten thousand.</span>
          </h1>


          {/* DESCRIPTION */}
          <p className="hero-description">
            CyberSentinels watches how files are actually touched — rate,
            rename bursts, deletions and canary files — then combines
            the evidence into one explainable score before an attack
            finishes encrypting your data.
          </p>


          {/* THREAT CHART */}
          <ThreatChart />


          {/* PROCESS BAR */}
          <div className="process-bar">

            <div>
              <span>01</span> OBSERVE
            </div>

            <div>
              <span>02</span> CORRELATE
            </div>

            <div>
              <span>03</span> RESPOND
            </div>

          </div>

        </div>

      </section>


      {/* ================================
          RIGHT SIDE
      ================================= */}

      <section className="login-section">

        <div className="login-container">

          {/* ADMIN LABEL */}
          <div className="admin-label">
            <span className="status-dot" />
            ADMIN CONSOLE ACCESS
          </div>


          {/* WELCOME */}
          <h2>Welcome back.</h2>

          <p className="login-description">
            Sign into see every endpoint's live risk score and the
            exact signals behind it.
          </p>


          {/* LOGIN FORM */}
          <form onSubmit={handleSubmit}>

            {/* EMAIL */}
            <div className="input-group">

              <label>EMAIL</label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>


            {/* PASSWORD HEADER */}
            <div className="password-header">

              <label>PASSWORD</label>

              <button
                type="button"
                className="forgot-button"
                onClick={() =>
                  setMessage("Password reset selected.")
                }
              >
                Forgot password?
              </button>

            </div>


            {/* PASSWORD */}
            <input
              className="password-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
            />


            {/* REMEMBER DEVICE */}
            <label className="remember-row">

              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />

              <span className="custom-checkbox" />

              Remember this device

            </label>


            {/* LOGIN BUTTON */}
            <button
              className="login-button"
              type="submit"
            >
              SIGN IN SECURELY →
            </button>

          </form>


          {/* MESSAGE */}
          {message && (
            <div className="login-message">
              {message}
            </div>
          )}


          {/* DIVIDER */}
          <div className="divider">

            <span />

            <p>OR CONTINUE WITH</p>

            <span />

          </div>


          {/* SOCIAL BUTTONS */}
          <div className="social-buttons">

            <button type="button">
              ◎
            </button>

            <button type="button">
              ●
            </button>

            <button type="button">
              ✉
            </button>

          </div>


          {/* DEPLOYMENT */}
          <p className="deployment">

            New institution?

            <button type="button" onClick={onSignup}>
              Request a deployment
            </button>

          </p>

        </div>

      </section>

    </main>
  );
}
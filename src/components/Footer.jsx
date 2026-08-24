import React from "react";

function Footer() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      {/* =========================================
          TOP FOOTER
      ========================================== */}

      <div className="footer-container">

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand">

            <button
              className="footer-logo"
              onClick={() => scrollToSection("hero")}
            >

              <span className="footer-logo-mark">
                <i></i>
                <i></i>
                <i></i>
              </span>

              <span>
                CyberSentinels
              </span>

            </button>


            <p>
              Lightweight endpoint intelligence for
              detecting suspicious behaviour before
              it becomes a threat.
            </p>


            <div className="footer-system">

              <span className="footer-system-dot"></span>

              <span>
                SYSTEM OPERATIONAL
              </span>

            </div>

          </div>


          {/* NAVIGATION */}

          <div className="footer-column">

            <span className="footer-column-title">
              EXPLORE
            </span>

            <button onClick={() => scrollToSection("hero")}>
              Overview
            </button>

            <button onClick={() => scrollToSection("signals")}>
              Security Signals
            </button>

            <button onClick={() => scrollToSection("architecture")}>
              Architecture
            </button>

            <button onClick={() => scrollToSection("detection")}>
              Detection Engine
            </button>

          </div>


          {/* TECHNOLOGY */}

          <div className="footer-column">

            <span className="footer-column-title">
              TECHNOLOGY
            </span>

            <span>Python Agent</span>
            <span>Flask API</span>
            <span>Isolation Forest</span>
            <span>Rule Engine</span>
            <span>MySQL</span>

          </div>


          {/* SYSTEM */}

          <div className="footer-column">

            <span className="footer-column-title">
              SYSTEM
            </span>

            <span>Endpoint Monitoring</span>
            <span>Behaviour Analysis</span>
            <span>Risk Scoring</span>
            <span>Threat Detection</span>
            <span>Security Analytics</span>

          </div>

        </div>


        {/* =========================================
            LARGE FOOTER STATEMENT
        ========================================== */}

        <div className="footer-statement">

          <span>
            SECURITY SHOULD BE
          </span>

          <strong>
            OBSERVABLE.
          </strong>

          <strong className="footer-statement-muted">
            EXPLAINABLE.
          </strong>

          <strong className="footer-statement-cyan">
            ACTIONABLE.
          </strong>

        </div>


        {/* =========================================
            BOTTOM BAR
        ========================================== */}

        <div className="footer-bottom">

          <div className="footer-copyright">
            © 2026 CYBERSENTINEL
          </div>

          <div className="footer-meta">

            <span>
              SIH SOFTWARE EDITION
            </span>

            <i></i>

            <span>
              CYBERSECURITY
            </span>

            <i></i>

            <span>
              v1.0.0
            </span>

          </div>


          <button
            className="footer-top"
            onClick={() => scrollToSection("hero")}
          >

            BACK TO TOP

            <span>
              ↑
            </span>

          </button>

        </div>

      </div>


      {/* =========================================
          DECORATIVE GRID
      ========================================== */}

      <div className="footer-grid"></div>

    </footer>
  );
}

export default Footer;
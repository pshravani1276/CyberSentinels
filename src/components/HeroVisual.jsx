import React, { useEffect, useState } from "react";
import SecurityMonitor from "./SecurityMonitor";

function HeroVisual() {
  const [showMonitor, setShowMonitor] = useState(true);
  const [showDemoHint, setShowDemoHint] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDemoHint(true);
    }, 5500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hero-visual">

      {/* =========================
          DECORATIVE LABELS
      ========================= */}

      <div className="hero-visual-label label-top">
        <span></span>
        LIVE ENDPOINT TELEMETRY
      </div>

      <div className="hero-visual-label label-bottom">
        SENTINELLITE / 01
      </div>


      {/* =========================
          BACKGROUND GRID
      ========================= */}

      <div className="hero-visual-grid"></div>


      {/* =========================
          MONITOR
      ========================= */}

      <div
        className={`hero-monitor-wrapper ${
          showMonitor ? "monitor-visible" : ""
        }`}
      >

        <SecurityMonitor />

      </div>


      {/* =========================
          FLOATING STATUS
      ========================= */}

      <div className="hero-floating-status">

        <div className="floating-status-header">

          <span>
            DETECTION ENGINE
          </span>

          <div className="floating-online">
            <i></i>
            ACTIVE
          </div>

        </div>

        <div className="floating-status-value">
          BEHAVIOURAL
          <br />
          ANALYSIS
        </div>

        <div className="floating-status-line">

          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>

        </div>

      </div>


      {/* =========================
          DEMO HINT
      ========================= */}

      <div
        className={`hero-demo-hint ${
          showDemoHint ? "hint-visible" : ""
        }`}
      >

        <div className="hint-play">
          ▶
        </div>

        <div>

          <span>
            WANT TO SEE IT IN ACTION?
          </span>

          <strong>
            SCROLL FOR LIVE DEMO
          </strong>

        </div>

      </div>


      {/* =========================
          DECORATIVE CORNERS
      ========================= */}

      <div className="hero-corner corner-one"></div>
      <div className="hero-corner corner-two"></div>
      <div className="hero-corner corner-three"></div>
      <div className="hero-corner corner-four"></div>

    </div>
  );
}

export default HeroVisual;
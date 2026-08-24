import React, { useEffect, useState } from "react";

const events = [
  "Process baseline verified",
  "Network behaviour analysed",
  "File activity captured",
  "Behavioural pattern updated",
  "Endpoint telemetry received",
];

function SecurityMonitor() {
  const [risk, setRisk] = useState(18);
  const [eventIndex, setEventIndex] = useState(0);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const eventTimer = setInterval(() => {
      setEventIndex((prev) => (prev + 1) % events.length);
      setPulse(true);

      setTimeout(() => {
        setPulse(false);
      }, 500);
    }, 2200);

    return () => clearInterval(eventTimer);
  }, []);

  useEffect(() => {
    const riskTimer = setInterval(() => {
      setRisk((prev) => {
        const next = prev + (Math.random() > 0.6 ? 1 : -1);

        return Math.max(12, Math.min(24, next));
      });
    }, 1800);

    return () => clearInterval(riskTimer);
  }, []);

  return (
    <div className="security-monitor">

      {/* =========================
          AMBIENT GLOW
      ========================= */}

      <div className="monitor-ambient-glow"></div>


      {/* =========================
          HEADER
      ========================= */}

      <div className="security-monitor-header">

        <div className="monitor-title">

          <div className="monitor-live-dot"></div>

          <div>
            <span>ENDPOINT SECURITY</span>
            <strong>DESKTOP-042</strong>
          </div>

        </div>

        <div className="monitor-state">
          SYSTEM ONLINE
        </div>

      </div>


      {/* =========================
          MAIN VISUAL
      ========================= */}

      <div className="security-monitor-body">

        {/* RADAR */}

        <div className="security-radar">

          <div className="radar-ring ring-small"></div>
          <div className="radar-ring ring-medium"></div>
          <div className="radar-ring ring-large"></div>

          <div className="radar-axis axis-x"></div>
          <div className="radar-axis axis-y"></div>

          <div className="radar-sweep"></div>

          <div className="radar-blip blip-one"></div>
          <div className="radar-blip blip-two"></div>
          <div className="radar-blip blip-three"></div>

          <div className="radar-core"></div>

        </div>


        {/* RISK */}

        <div className="monitor-risk">

          <span>RISK SCORE</span>

          <div className="monitor-risk-number">
            {risk}
          </div>

          <div className="monitor-risk-label">
            LOW / NORMAL
          </div>

        </div>

      </div>


      {/* =========================
          TELEMETRY
      ========================= */}

      <div className="monitor-telemetry">

        <div className="telemetry-item">

          <span>PROCESSES</span>

          <strong>142</strong>

        </div>

        <div className="telemetry-item">

          <span>NETWORK</span>

          <strong>38</strong>

        </div>

        <div className="telemetry-item">

          <span>FILE EVENTS</span>

          <strong>217</strong>

        </div>

      </div>


      {/* =========================
          LIVE EVENT
      ========================= */}

      <div
        className={`monitor-event-live ${
          pulse ? "event-pulse" : ""
        }`}
      >

        <div className="event-indicator">
          +
        </div>

        <div className="event-content">

          <span>
            LIVE TELEMETRY
          </span>

          <strong>
            {events[eventIndex]}
          </strong>

        </div>

        <div className="event-time">
          NOW
        </div>

      </div>


      {/* =========================
          FOOTER
      ========================= */}

      <div className="security-monitor-footer">

        <span>
          AGENT / PYTHON
        </span>

        <span>
          ML / ISOLATION FOREST
        </span>

        <span className="monitor-secure">
          ● SECURE
        </span>

      </div>

    </div>
  );
}

export default SecurityMonitor;
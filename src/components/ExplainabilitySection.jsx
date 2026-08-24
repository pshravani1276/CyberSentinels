import React, { useEffect, useState } from "react";

const signals = [
  {
    id: "SIG-01",
    name: "Unusual Process Activity",
    source: "PROCESS MONITOR",
    contribution: 34,
    severity: "HIGH",
    description:
      "A process behaviour pattern deviated significantly from the endpoint baseline.",
  },
  {
    id: "SIG-02",
    name: "Unexpected File Modification",
    source: "FILE MONITOR",
    contribution: 27,
    severity: "MEDIUM",
    description:
      "Multiple protected files were modified outside the expected activity pattern.",
  },
  {
    id: "SIG-03",
    name: "Network Behaviour Deviation",
    source: "NETWORK MONITOR",
    contribution: 21,
    severity: "MEDIUM",
    description:
      "The endpoint generated network activity that differed from its normal behavioural profile.",
  },
  {
    id: "SIG-04",
    name: "Rule Match",
    source: "RULE ENGINE",
    contribution: 18,
    severity: "LOW",
    description:
      "A predefined security rule was triggered by the observed endpoint behaviour.",
  },
];

function ExplainabilitySection() {
  const [activeSignal, setActiveSignal] = useState(0);
  const [visibleScore, setVisibleScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSignal((previous) => (previous + 1) % signals.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let current = 0;

    const animation = setInterval(() => {
      current += 2;

      if (current >= 94) {
        current = 94;
        clearInterval(animation);
      }

      setVisibleScore(current);
    }, 25);

    return () => clearInterval(animation);
  }, []);

  const currentSignal = signals[activeSignal];

  return (
    <section
      className="explainability-section"
      id="explainability"
    >

      <div className="explainability-container">

        {/* =========================
            HEADER
        ========================= */}

        <div className="explainability-header">

          <div className="explainability-eyebrow">
            <span></span>
            EXPLAINABLE SECURITY / 05
          </div>

          <div className="explainability-heading">

            <h2>
              Every alert
              <br />
              <span>has a reason.</span>
            </h2>

            <p>
              Security teams should never have to trust a black box.
              SentinelLite breaks down every risk score into the
              signals that contributed to it.
            </p>

          </div>

        </div>


        {/* =========================
            EXPLAINABILITY CONSOLE
        ========================= */}

        <div className="explainability-console">

          {/* TOP BAR */}

          <div className="explainability-topbar">

            <div>
              SENTINELLITE / EXPLAINABILITY ENGINE
            </div>

            <div className="explainability-status">
              <span></span>
              DECISION TRACE AVAILABLE
            </div>

          </div>


          {/* MAIN AREA */}

          <div className="explainability-main">

            {/* =========================
                SCORE
            ========================= */}

            <div className="explainability-score">

              <div className="score-label">
                ENDPOINT RISK
              </div>

              <div className="large-score">
                {visibleScore}
                <small>/100</small>
              </div>

              <div className="risk-level">
                <span></span>
                HIGH RISK
              </div>

              <p>
                Risk score calculated from behavioural deviation,
                rule matches and endpoint activity.
              </p>

              <div className="score-meta">

                <div>
                  <span>MODEL</span>
                  <strong>ISOLATION FOREST</strong>
                </div>

                <div>
                  <span>ENGINE</span>
                  <strong>HYBRID</strong>
                </div>

              </div>

            </div>


            {/* =========================
                SIGNAL CONTRIBUTIONS
            ========================= */}

            <div className="signal-contributions">

              <div className="contribution-header">

                <div>
                  SIGNAL CONTRIBUTIONS
                </div>

                <span>
                  04 SIGNALS
                </span>

              </div>


              <div className="contribution-list">

                {signals.map((signal, index) => (

                  <button
                    key={signal.id}
                    className={`contribution-item ${
                      activeSignal === index
                        ? "active"
                        : ""
                    }`}
                    onClick={() => setActiveSignal(index)}
                  >

                    <div className="contribution-number">
                      {signal.id}
                    </div>

                    <div className="contribution-info">

                      <div className="contribution-name">
                        {signal.name}
                      </div>

                      <div className="contribution-source">
                        {signal.source}
                      </div>

                    </div>

                    <div className="contribution-value">

                      <div className="contribution-bar">

                        <span
                          style={{
                            width: `${signal.contribution * 2.3}%`,
                          }}
                        ></span>

                      </div>

                      <strong>
                        +{signal.contribution}
                      </strong>

                    </div>

                  </button>

                ))}

              </div>

            </div>

          </div>


          {/* =========================
              DECISION TRACE
          ========================= */}

          <div className="decision-trace">

            <div className="trace-header">

              <span>
                ACTIVE DECISION TRACE
              </span>

              <small>
                {currentSignal.id}
              </small>

            </div>


            <div className="trace-content">

              <div className="trace-icon">
                +
              </div>

              <div className="trace-text">

                <span>
                  {currentSignal.source}
                </span>

                <strong>
                  {currentSignal.name}
                </strong>

                <p>
                  {currentSignal.description}
                </p>

              </div>

              <div
                className={`trace-severity ${currentSignal.severity.toLowerCase()}`}
              >
                {currentSignal.severity}
              </div>

            </div>

          </div>


          {/* =========================
              DECISION FLOW
          ========================= */}

          <div className="decision-flow">

            <div className="flow-step">

              <span>01</span>

              <strong>
                COLLECT
              </strong>

              <small>
                Endpoint signals
              </small>

            </div>

            <div className="flow-arrow">
              →
            </div>

            <div className="flow-step">

              <span>02</span>

              <strong>
                ANALYZE
              </strong>

              <small>
                ML + rules
              </small>

            </div>

            <div className="flow-arrow">
              →
            </div>

            <div className="flow-step">

              <span>03</span>

              <strong>
                EXPLAIN
              </strong>

              <small>
                Signal contribution
              </small>

            </div>

            <div className="flow-arrow">
              →
            </div>

            <div className="flow-step">

              <span>04</span>

              <strong>
                ACT
              </strong>

              <small>
                Security response
              </small>

            </div>

          </div>

        </div>


        {/* =========================
            BOTTOM MESSAGE
        ========================= */}

        <div className="explainability-message">

          <div className="message-mark">
            /
          </div>

          <div>

            <span>
              WHY THIS MATTERS
            </span>

            <p>
              Instead of producing a mysterious “AI detected something”
              message, SentinelLite shows security teams the exact
              behavioural signals behind the decision.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ExplainabilitySection;
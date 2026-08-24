import React, { useEffect, useState } from "react";

const architecture = [
  {
    id: "01",
    category: "ENDPOINT",
    title: "Python Agent",
    description:
      "Lightweight endpoint monitoring collects process, file and system activity.",
    technology: "Python",
    icon: "⌁",
  },
  {
    id: "02",
    category: "BACKEND",
    title: "Flask API",
    description:
      "Endpoint telemetry is securely received and normalized by the backend.",
    technology: "Flask",
    icon: "⇄",
  },
  {
    id: "03",
    category: "DETECTION",
    title: "Hybrid Engine",
    description:
      "Machine learning and deterministic rules identify abnormal behaviour.",
    technology: "ML + Rules",
    icon: "◈",
  },
  {
    id: "04",
    category: "ANALYSIS",
    title: "Risk Scoring",
    description:
      "Multiple signals are combined into one explainable threat score.",
    technology: "Risk Engine",
    icon: "△",
  },
  {
    id: "05",
    category: "STORAGE",
    title: "Security Data",
    description:
      "Events, scores and alerts are retained for investigation and analysis.",
    technology: "Database",
    icon: "▣",
  },
  {
    id: "06",
    category: "CONSOLE",
    title: "Security Console",
    description:
      "Security teams see threats, risk levels and actionable alerts.",
    technology: "React",
    icon: "▤",
  },
];

function ArchitectureSection() {
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((current) => (current + 1) % architecture.length);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const active = architecture[activeNode];

  return (
    <section
      className="architecture-section"
      id="architecture"
      aria-labelledby="architecture-heading"
    >

      <div className="architecture-container">

        {/* =========================================
            HEADER
        ========================================== */}

        <div className="architecture-header">

          <div className="architecture-eyebrow">

            <span />

            SYSTEM ARCHITECTURE / 03

          </div>


          <div className="architecture-heading">

            <h2 id="architecture-heading">

              From raw activity

              <br />

              <span>
                to security intelligence.
              </span>

            </h2>


            <p>

              A lightweight security pipeline connects
              endpoint telemetry, behavioural detection,
              risk analysis and response.

            </p>

          </div>

        </div>


        {/* =========================================
            ARCHITECTURE FRAME
        ========================================== */}

        <div className="architecture-frame">


          {/* TOP FRAME BAR */}

          <div className="architecture-frame-top">

            <div className="architecture-frame-title">

              <span className="architecture-live-dot" />

              SENTINELLITE / DETECTION PIPELINE

            </div>


            <div className="architecture-frame-status">

              <span />

              ALL SYSTEMS OPERATIONAL

            </div>

          </div>


          {/* =======================================
              HORIZONTAL PIPELINE
          ======================================== */}

          <div className="architecture-scroll">

            <div className="architecture-pipeline">


              {architecture.map((node, index) => (

                <React.Fragment key={node.id}>


                  {/* NODE */}

                  <button
                    type="button"
                    className={`architecture-node ${
                      activeNode === index
                        ? "active"
                        : ""
                    }`}
                    onClick={() => setActiveNode(index)}
                    aria-pressed={activeNode === index}
                  >

                    {/* Node number */}

                    <div className="architecture-node-top">

                      <span className="architecture-node-number">
                        {node.id}
                      </span>


                      <span className="architecture-node-category">
                        {node.category}
                      </span>

                    </div>


                    {/* Icon */}

                    <div className="architecture-node-icon">

                      {node.icon}

                    </div>


                    {/* Title */}

                    <h3>

                      {node.title}

                    </h3>


                    {/* Technology */}

                    <span className="architecture-node-tech">

                      {node.technology}

                    </span>


                    {/* Status */}

                    <div className="architecture-node-status">

                      <span />

                      {activeNode === index
                        ? "ACTIVE"
                        : "READY"}

                    </div>

                  </button>


                  {/* CONNECTOR */}

                  {index < architecture.length - 1 && (

                    <div
                      className={`architecture-connector ${
                        activeNode > index
                          ? "passed"
                          : ""
                      }`}
                    >

                      <span />

                    </div>

                  )}

                </React.Fragment>

              ))}


            </div>

          </div>


          {/* =======================================
              ACTIVE NODE INFORMATION
          ======================================== */}

          <div className="architecture-active">


            <div className="architecture-active-index">

              {active.id}

            </div>


            <div className="architecture-active-copy">

              <span>

                ACTIVE COMPONENT / {active.category}

              </span>


              <h3>

                {active.title}

              </h3>


              <p>

                {active.description}

              </p>

            </div>


            <div className="architecture-active-tech">

              <span>
                TECHNOLOGY
              </span>

              <strong>
                {active.technology}
              </strong>

            </div>


            <div className="architecture-active-state">

              <span />

              PROCESSING

            </div>

          </div>


          {/* =======================================
              DATA FLOW
          ======================================== */}

          <div className="architecture-flow">


            <div className="architecture-flow-label">

              DATA FLOW

            </div>


            <div className="architecture-flow-track">

              <span className="flow-active">
                EVENT
              </span>

              <i />

              <span>
                DETECT
              </span>

              <i />

              <span>
                SCORE
              </span>

              <i />

              <span>
                ALERT
              </span>

            </div>


            <strong>
              CONTINUOUS
            </strong>

          </div>


        </div>


        {/* =========================================
            BOTTOM STATS
        ========================================== */}

        <div className="architecture-stats">


          <div>

            <span>
              06
            </span>

            <strong>
              COMPONENTS
            </strong>

            <small>
              One connected pipeline
            </small>

          </div>


          <div>

            <span>
              ML
            </span>

            <strong>
              HYBRID DETECTION
            </strong>

            <small>
              Behaviour + rules
            </small>

          </div>


          <div>

            <span>
              24/7
            </span>

            <strong>
              MONITORING
            </strong>

            <small>
              Continuous endpoint analysis
            </small>

          </div>


          <div>

            <span>
              01
            </span>

            <strong>
              EXPLAINABLE SCORE
            </strong>

            <small>
              Clear threat prioritization
            </small>

          </div>


        </div>


        {/* =========================================
            FOOTER
        ========================================== */}

        <div className="architecture-footer">

          <span>
            ENDPOINT
          </span>

          <div>
            <span />
          </div>

          <span>
            INTELLIGENCE
          </span>

          <div>
            <span />
          </div>

          <span>
            RESPONSE
          </span>


          <strong>
            PIPELINE / ONLINE
          </strong>

        </div>

      </div>

    </section>
  );
}

export default ArchitectureSection;
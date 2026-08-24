import React, { useEffect, useState } from "react";
import "../styles/landing.css";


const signals = [
  {
    id: "01",
    type: "PROCESS",
    title: "Unusual Process Activity",
    description:
      "A newly spawned process is behaving outside the normal endpoint baseline.",
    value: "HIGH",
    metric: "+82%",
    detail: "BEHAVIOUR DEVIATION",
  },
  {
    id: "02",
    type: "NETWORK",
    title: "Unexpected Network Connection",
    description:
      "Endpoint communication pattern differs from previously observed activity.",
    value: "MEDIUM",
    metric: "+47%",
    detail: "ANOMALY SCORE",
  },
  {
    id: "03",
    type: "FILE SYSTEM",
    title: "Abnormal File Modification",
    description:
      "Rapid modification activity detected across multiple user directories.",
    value: "CRITICAL",
    metric: "+94%",
    detail: "RISK SIGNAL",
  },
];

function SecuritySignals() {
  const [activeSignal, setActiveSignal] = useState(0);

  /*
   * ==========================================
   * AUTO ROTATION
   * ==========================================
   */

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSignal((prev) => (prev + 1) % signals.length);
    }, 4000);

    return () => {
      clearInterval(interval);
    };
  }, []);


  /*
   * ==========================================
   * ACTIVE SIGNAL
   * ==========================================
   */

  const currentSignal = signals[activeSignal];


  return (
    <section
      className="signals-section"
      id="signals"
      aria-labelledby="signals-heading"
    >

      <div className="signals-container">


        {/* ========================================
            SECTION HEADER
        ======================================== */}

        <div className="signals-header">

          <div className="section-eyebrow">

            <span className="eyebrow-dot"></span>

            SECURITY SIGNALS / LIVE ANALYSIS

          </div>


          <div className="signals-heading-row">

            <div>

              <h2 id="signals-heading">

                Ransomware doesn't start
                <br />

                with thousands of files.

                <br />

                <span>
                  It starts with a few suspicious actions.
                </span>

              </h2>

            </div>


            <p>

              CyberSentinels catches unusual file activity,
              connects the signals and raises an explainable
              alert before the damage spreads.

            </p>

          </div>

        </div>


        {/* ========================================
            SIGNAL VISUALIZER
        ======================================== */}

        <div className="signals-interface">


          {/* ======================================
              LEFT — SIGNAL LIST
          ====================================== */}

          <div className="signal-list">


            <div className="signal-list-top">

              <span>
                DETECTED ACTIVITY
              </span>


              <span className="live-indicator">

                <span></span>

                LIVE

              </span>

            </div>


            {signals.map((signal, index) => (

              <button
                key={signal.id}
                type="button"
                className={`signal-item ${
                  activeSignal === index
                    ? "active"
                    : ""
                }`}
                onClick={() => setActiveSignal(index)}
                aria-pressed={activeSignal === index}
              >

                <div className="signal-number">

                  {signal.id}

                </div>


                <div className="signal-main">

                  <span className="signal-type">

                    {signal.type}

                  </span>


                  <strong>

                    {signal.title}

                  </strong>


                  <p>

                    {signal.description}

                  </p>

                </div>


                <div
                  className={`signal-status ${
                    signal.value.toLowerCase()
                  }`}
                >

                  {signal.value}

                </div>

              </button>

            ))}

          </div>


          {/* ======================================
              RIGHT — SIGNAL ANALYSIS
          ====================================== */}

          <div className="signal-analysis">


            {/* ====================================
                ANALYSIS HEADER
            ==================================== */}

            <div className="analysis-top">

              <div>

                <span>
                  ACTIVE SIGNAL
                </span>

                <h3>
                  {currentSignal.title}
                </h3>

              </div>


              <div className="analysis-id">

                SIG-{currentSignal.id}

              </div>

            </div>


            {/* ====================================
                GRAPH
            ==================================== */}

            <div className="signal-graph">

              <div className="graph-label">

                <span>
                  {currentSignal.detail}
                </span>

                <span>
                  {currentSignal.metric}
                </span>

              </div>


              <div className="graph">

                {Array.from({ length: 28 }).map(
                  (_, index) => {

                    const baseHeight =
                      20 +
                      Math.abs(
                        Math.sin(
                          index * 0.8 +
                          activeSignal
                        )
                      ) * 45;


                    const isSpike =
                      index > 20 &&
                      index % 2 ===
                        activeSignal % 2;


                    return (
                      <span
                        key={index}
                        className={
                          isSpike
                            ? "spike"
                            : ""
                        }
                        style={{
                          height: `${
                            isSpike
                              ? baseHeight + 25
                              : baseHeight
                          }px`,
                        }}
                      />
                    );

                  }
                )}

              </div>


              <div className="graph-axis">

                <span>
                  10:42
                </span>

                <span>
                  10:44
                </span>

                <span>
                  10:46
                </span>

                <span>
                  10:48
                </span>

                <span>
                  NOW
                </span>

              </div>

            </div>


            {/* ====================================
                ANALYSIS DATA
            ==================================== */}

            <div className="analysis-data">


              <div className="data-box">

                <span>
                  RISK LEVEL
                </span>

                <strong
                  className={`risk-${currentSignal.value.toLowerCase()}`}
                >
                  {currentSignal.value}
                </strong>

              </div>


              <div className="data-box">

                <span>
                  ANOMALY SCORE
                </span>

                <strong>
                  {currentSignal.metric}
                </strong>

              </div>


              <div className="data-box">

                <span>
                  DETECTION ENGINE
                </span>

                <strong>
                  ML + RULES
                </strong>

              </div>


              <div className="data-box">

                <span>
                  STATUS
                </span>

                <strong className="status-investigate">

                  INVESTIGATING

                </strong>

              </div>

            </div>


            {/* ====================================
                EXPLANATION
            ==================================== */}

            <div className="analysis-explanation">

              <div className="explanation-icon">
                !
              </div>


              <div>

                <span>
                  WHY WAS THIS FLAGGED?
                </span>

                <p>

                  SentinelLite detected a significant
                  deviation from the endpoint's learned
                  behavioural baseline. The activity has
                  been forwarded to the risk engine for
                  further analysis.

                </p>

              </div>

            </div>


          </div>

        </div>


        {/* ========================================
            BOTTOM PIPELINE
        ======================================== */}

        <div className="detection-pipeline">


          <div className="pipeline-step active">

            <span>
              01
            </span>

            <strong>
              MONITOR
            </strong>

            <small>
              Collect endpoint activity
            </small>

          </div>


          <div className="pipeline-line"></div>


          <div className="pipeline-step active">

            <span>
              02
            </span>

            <strong>
              DETECT
            </strong>

            <small>
              Identify abnormal behaviour
            </small>

          </div>


          <div className="pipeline-line"></div>


          <div className="pipeline-step">

            <span>
              03
            </span>

            <strong>
              ANALYZE
            </strong>

            <small>
              Calculate risk score
            </small>

          </div>


          <div className="pipeline-line"></div>


          <div className="pipeline-step">

            <span>
              04
            </span>

            <strong>
              RESPOND
            </strong>

            <small>
              Generate security alert
            </small>

          </div>

        </div>


        {/* ========================================
            SECTION FOOTER
        ======================================== */}

        <div className="signals-footer">

          <span>
            SIGNAL ENGINE / CONTINUOUS MONITORING
          </span>

          <div className="signals-footer-line">

            <span></span>

          </div>

          <strong>
            {String(activeSignal + 1).padStart(2, "0")} / 03
          </strong>

        </div>


      </div>

    </section>
  );
}

export default SecuritySignals;
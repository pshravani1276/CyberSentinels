import React, { useEffect, useState } from "react";

const detectionStages = [
  {
    id: "01",
    label: "OBSERVE",
    title: "Endpoint Activity",
    description:
      "The endpoint agent continuously observes processes, files, system activity and network behaviour.",
    score: "12",
    status: "NORMAL",
  },
  {
    id: "02",
    label: "DETECT",
    title: "Behavioural Anomaly",
    description:
      "Isolation Forest identifies activity that deviates significantly from the learned behavioural baseline.",
    score: "68",
    status: "ANOMALY",
  },
  {
    id: "03",
    label: "CORRELATE",
    title: "Rule Engine",
    description:
      "Deterministic security rules correlate suspicious signals and add explainable threat indicators.",
    score: "81",
    status: "SUSPICIOUS",
  },
  {
    id: "04",
    label: "ASSESS",
    title: "Risk Engine",
    description:
      "ML confidence and rule-based signals are combined to calculate an overall endpoint risk score.",
    score: "94",
    status: "CRITICAL",
  },
];

function DetectionSection() {
  const [activeStage, setActiveStage] = useState(0);
  const [pulse, setPulse] = useState(0);

  const currentStage = detectionStages[activeStage];


  /*
   * ==========================================
   * AUTOMATIC STAGE ROTATION
   * ==========================================
   */

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage(
        (previous) =>
          (previous + 1) % detectionStages.length
      );
    }, 3500);

    return () => clearInterval(interval);
  }, []);


  /*
   * ==========================================
   * LIVE PULSE
   * ==========================================
   */

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);


  /*
   * ==========================================
   * SIGNAL VALUES
   * ==========================================
   */

  const signalValues = {
    ml: activeStage === 0 ? 42 : activeStage === 1 ? 72 : 87,
    rule: activeStage === 0 ? 28 : activeStage === 1 ? 54 : 76,
    behaviour:
      activeStage === 0
        ? 18
        : activeStage === 1
        ? 68
        : activeStage === 2
        ? 82
        : 94,
  };


  /*
   * ==========================================
   * STAGE SELECT
   * ==========================================
   */

  const selectStage = (index) => {
    setActiveStage(index);
  };


  return (
    <section
      className="detection-section"
      id="detection"
      aria-labelledby="detection-heading"
      justify-center
    >

      <div className="detection-container ">


        {/* ========================================
            HEADER
        ======================================== */}

        <div className="detection-header">

          <div className="detection-eyebrow">

            <span />

            DETECTION ENGINE / 04

          </div>


          <div className="detection-heading-row">

            <div>

              <h2 id="detection-heading">

                Not every anomaly

                <br />

                <span>
                  is a threat.
                </span>

              </h2>

            </div>


            <p>

              SentinelLite combines machine learning
              with explainable security rules to distinguish
              unusual behaviour from genuinely risky activity.

            </p>

          </div>

        </div>


        {/* ========================================
            MAIN DETECTION CONSOLE
        ======================================== */}

        <div className="detection-console">


          {/* ======================================
              CONSOLE HEADER
          ====================================== */}

          <div className="detection-console-bar">

            <div className="console-title">

              <span className="console-live-dot" />

              SENTINELLITE / HYBRID DETECTION ENGINE

            </div>


            <div className="console-live">

              <span />

              ANALYSIS ACTIVE

            </div>

          </div>


          {/* ======================================
              MAIN TWO-COLUMN AREA
          ====================================== */}

          <div className="detection-main">


            {/* ====================================
                LEFT — DETECTION PIPELINE
            ==================================== */}

            <div className="detection-stages">


              <div className="stages-heading">

                <span>
                  DETECTION PIPELINE
                </span>

                <strong>
                  {String(activeStage + 1).padStart(2, "0")}
                  {" / "}
                  04
                </strong>

              </div>


              {detectionStages.map((stage, index) => (

                <button
                  key={stage.id}
                  type="button"
                  className={`detection-stage ${
                    activeStage === index
                      ? "active"
                      : ""
                  }`}
                  onClick={() => selectStage(index)}
                  aria-pressed={
                    activeStage === index
                  }
                >

                  <div className="stage-number">

                    {stage.id}

                  </div>


                  <div className="stage-content">

                    <span>

                      {stage.label}

                    </span>


                    <strong>

                      {stage.title}

                    </strong>

                  </div>


                  <div
                    className={`stage-state ${
                      stage.status.toLowerCase()
                    }`}
                  >

                    {stage.status}

                  </div>

                </button>

              ))}


              {/* PIPELINE FOOTER */}

              <div className="stages-footer">

                <span>

                  ENDPOINT / DESKTOP-042

                </span>

                <span>

                  LIVE

                </span>

              </div>

            </div>


            {/* ====================================
                RIGHT — INTELLIGENCE PANEL
            ==================================== */}

            <div className="detection-analysis">


              {/* ==================================
                  RISK SCORE
              ================================== */}

              <div className="risk-score-panel">


                <div className="score-header">

                  <div>

                    <span>
                      CURRENT RISK SCORE
                    </span>

                    <small>
                      ENDPOINT / DESKTOP-042
                    </small>

                  </div>


                  <div
                    className={`score-status ${
                      currentStage.status.toLowerCase()
                    }`}
                  >

                    {currentStage.status}

                  </div>

                </div>


                <div className="score-display">


                  {/* SCORE RING */}

                  <div
                    className={`score-ring score-${activeStage}`}
                  >

                    <div className="score-ring-inner">

                      <strong>
                        {currentStage.score}
                      </strong>

                      <span>
                        / 100
                      </span>

                    </div>

                  </div>


                  {/* SCORE DESCRIPTION */}

                  <div className="score-description">

                    <span>

                      {currentStage.label}

                    </span>


                    <h3>

                      {currentStage.title}

                    </h3>


                    <p>

                      {currentStage.description}

                    </p>


                    <div className="score-meta">

                      <span>

                        SIGNAL CONFIDENCE

                      </span>

                      <strong>

                        {currentStage.score}%

                      </strong>

                    </div>

                  </div>

                </div>

              </div>


              {/* ==================================
                  SIGNAL CORRELATION
              ================================== */}

              <div className="detection-breakdown">


                <div className="breakdown-title">

                  <span>
                    SIGNAL CORRELATION
                  </span>

                  <strong>
                    LIVE
                  </strong>

                </div>


                <div className="signal-bars">


                  {/* ML */}

                  <div className="signal-bar-row">

                    <div className="bar-info">

                      <span>
                        ISOLATION FOREST
                      </span>

                      <strong>
                        {signalValues.ml}%
                      </strong>

                    </div>


                    <div className="bar-track">

                      <div
                        className="bar-fill ml"
                        style={{
                          width:
                            `${signalValues.ml}%`,
                        }}
                      />

                    </div>

                  </div>


                  {/* RULE ENGINE */}

                  <div className="signal-bar-row">

                    <div className="bar-info">

                      <span>
                        RULE ENGINE
                      </span>

                      <strong>
                        {signalValues.rule}%
                      </strong>

                    </div>


                    <div className="bar-track">

                      <div
                        className="bar-fill rule"
                        style={{
                          width:
                            `${signalValues.rule}%`,
                        }}
                      />

                    </div>

                  </div>


                  {/* BEHAVIOUR */}

                  <div className="signal-bar-row">

                    <div className="bar-info">

                      <span>
                        BEHAVIOURAL DEVIATION
                      </span>

                      <strong>
                        {signalValues.behaviour}%
                      </strong>

                    </div>


                    <div className="bar-track">

                      <div
                        className="bar-fill behaviour"
                        style={{
                          width:
                            `${signalValues.behaviour}%`,
                        }}
                      />

                    </div>

                  </div>


                </div>

              </div>


              {/* ==================================
                  THREAT STATUS
              ================================== */}

              <div
                className={`detection-alert ${
                  activeStage === 3
                    ? "critical"
                    : ""
                }`}
              >

                <div className="alert-symbol">

                  !

                </div>


                <div className="alert-content">

                  <span>

                    SECURITY ENGINE

                  </span>


                  <strong>

                    {activeStage === 3
                      ? "THREAT DETECTED"
                      : "MONITORING ACTIVITY"}

                  </strong>


                  <p>

                    {activeStage === 3
                      ? "Multiple suspicious signals have crossed the risk threshold. Security alert generated."
                      : "Endpoint activity is being continuously evaluated against behavioural and rule-based signals."}

                  </p>

                </div>


                <div className="alert-code">

                  {activeStage === 3
                    ? "ALERT-094"
                    : "MON-021"}

                </div>

              </div>


            </div>

          </div>


          {/* ======================================
              LIVE EVENT STREAM
          ====================================== */}

          <div className="event-stream">


            <div className="stream-label">

              <span />

              LIVE EVENT STREAM

            </div>


            <div className="stream-events">

              <span>

                <b>
                  10:48:{21 + (pulse % 8)}
                </b>

                Process anomaly detected

              </span>


              <span>

                <b>
                  10:48:23
                </b>

                Rule #R-17 matched

              </span>


              <span>

                <b>
                  10:48:24
                </b>

                Risk score recalculated

              </span>


              <span>

                <b>
                  10:48:26
                </b>

                Endpoint status updated

              </span>

            </div>

          </div>


        </div>


        {/* ========================================
            BOTTOM DETECTION PROCESS
        ======================================== */}

        <div className="detection-statement">


          <div className="detection-statement-item">

            <span>
              01
            </span>

            <strong>
              OBSERVE
            </strong>

            <p>
              Collect behavioural signals.
            </p>

          </div>


          <div className="detection-statement-item">

            <span>
              02
            </span>

            <strong>
              COMPARE
            </strong>

            <p>
              Detect deviation from baseline.
            </p>

          </div>


          <div className="detection-statement-item">

            <span>
              03
            </span>

            <strong>
              CORRELATE
            </strong>

            <p>
              Combine ML and rule signals.
            </p>

          </div>


          <div className="detection-statement-item">

            <span>
              04
            </span>

            <strong>
              ALERT
            </strong>

            <p>
              Surface actionable threats.
            </p>

          </div>


        </div>


        {/* ========================================
            FOOTER
        ======================================== */}

        <div className="detection-footer">

          <span>
            BEHAVIOURAL ANALYSIS
          </span>

          <div className="detection-footer-line">

            <span />

          </div>

          <span>
            ML + RULES
          </span>

          <div className="detection-footer-line">

            <span />

          </div>

          <span>
            EXPLAINABLE RISK
          </span>

          <strong>
            ENGINE / ONLINE
          </strong>

        </div>


      </div>

    </section>
  );
}

export default DetectionSection;
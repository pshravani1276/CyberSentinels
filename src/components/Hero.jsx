import React, { useEffect, useRef, useState } from "react";

function Hero() {
  const [systemStatus, setSystemStatus] = useState("MONITORING");
  const [pulse, setPulse] = useState(0);

  const [showVideo, setShowVideo] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const videoRef = useRef(null);
  const infoTimerRef = useRef(null);
  const transitionTimerRef = useRef(null);

  const demoVideo = "/demo/ransomDemo.mp4";

  /*
   * ==========================================
   * SYSTEM STATUS
   * ==========================================
   */

  useEffect(() => {
    const statusTimer = setInterval(() => {
      setPulse((previous) => previous + 1);

      setSystemStatus((previous) =>
        previous === "MONITORING"
          ? "ANALYSING"
          : "MONITORING"
      );
    }, 3200);

    return () => clearInterval(statusTimer);
  }, []);


  /*
   * ==========================================
   * HERO NAVIGATION
   * ==========================================
   */

  const scrollToDetection = () => {
    document
      .getElementById("detection")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };


  const scrollToDemo = () => {
    document
      .getElementById("demo")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };


  /*
   * ==========================================
   * INFORMATION → VIDEO CYCLE
   * ==========================================
   *
   * Information is shown first.
   *
   * After 4.5 seconds:
   *
   * INFO
   *  ↓
   * TRANSITION
   *  ↓
   * VIDEO
   *
   * When video ends:
   *
   * VIDEO
   *  ↓
   * TRANSITION
   *  ↓
   * INFO
   *
   * Then the cycle repeats.
   */

  const startVideo = () => {
    clearTimeout(infoTimerRef.current);
    clearTimeout(transitionTimerRef.current);

    setTransitioning(true);

    transitionTimerRef.current = setTimeout(() => {
      setShowVideo(true);
      setTransitioning(false);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;

          videoRef.current
            .play()
            .catch(() => {
              // Browser may block autoplay.
              // User can still press play.
            });
        }
      }, 150);
    }, 700);
  };


  const returnToInformation = () => {
    clearTimeout(infoTimerRef.current);
    clearTimeout(transitionTimerRef.current);

    setTransitioning(true);

    transitionTimerRef.current = setTimeout(() => {
      setShowVideo(false);
      setTransitioning(false);

      startInformationTimer();
    }, 700);
  };


  const startInformationTimer = () => {
    clearTimeout(infoTimerRef.current);

    infoTimerRef.current = setTimeout(() => {
      startVideo();
    }, 4500);
  };


  /*
   * Start the first information phase
   */

  useEffect(() => {
    startInformationTimer();

    return () => {
      clearTimeout(infoTimerRef.current);
      clearTimeout(transitionTimerRef.current);
    };
  }, []);


  /*
   * ==========================================
   * VIDEO EVENTS
   * ==========================================
   */

  const handleVideoEnded = () => {
    returnToInformation();
  };


  /*
   * ==========================================
   * MANUAL VIDEO
   * ==========================================
   */

  const handleHeroDemoClick = () => {
    clearTimeout(infoTimerRef.current);

    if (showVideo) {
      videoRef.current?.play().catch(() => {});
      return;
    }

    startVideo();
  };


  return (
    <section
      className="hero-section"
      id="hero"
    >

      {/* ==========================================
          BACKGROUND
      ========================================== */}

      <div className="hero-grid"></div>

      <div className="hero-glow hero-glow-one"></div>

      <div className="hero-glow hero-glow-two"></div>


      {/* ==========================================
          HERO CONTAINER
      ========================================== */}

      <div className="hero-container">


        {/* ========================================
            LEFT SIDE
        ======================================== */}

        <div className="hero-content">

          <div className="hero-status">

            <span className="hero-status-dot"></span>

            <span>
              ENDPOINT SECURITY / SYSTEM ONLINE
            </span>

          </div>


          <h1 className="hero-title">

          Catch the first ten files, 

            <br />

            <span>
              not the last ten thousand.
            </span>

          </h1>


          <p className="hero-description">

            CyberSentinels watches how files are actually touched —
            rate, rename bursts, deletions and canary files —
            then combines the evidence into one explainable score
            before an attack finishes encrypting your data.

            Built for schools, clinics, NGOs and small offices
            that cannot run an enterprise SOC.

          </p>


          {/* ========================================
              CTA
          ======================================== */}

          <div className="hero-actions">

            <button
              className="hero-primary-button"
              onClick={scrollToDetection}
            >

              <span>
                EXPLORE DETECTION
              </span>

              <span className="button-arrow">
                →
              </span>

            </button>


            <button
              className="hero-secondary-button"
              onClick={handleHeroDemoClick}
            >

              <span className="play-icon">
                ▶
              </span>

              <span>
                WATCH DEMO
              </span>

            </button>

          </div>


          {/* ========================================
              SYSTEM METRICS
          ======================================== */}

          <div className="hero-metrics">

            <div className="hero-metric">

              <span>
                DETECTION
              </span>

              <strong>
                REAL-TIME
              </strong>

            </div>


            <div className="hero-metric-divider"></div>


            <div className="hero-metric">

              <span>
                ANALYSIS
              </span>

              <strong>
                ML + RULES
              </strong>

            </div>


            <div className="hero-metric-divider"></div>


            <div className="hero-metric">

              <span>
                RESPONSE
              </span>

              <strong>
                EXPLAINABLE
              </strong>

            </div>

          </div>


          {/* ========================================
              SYSTEM ID
          ======================================== */}

          <div className="hero-system-id">

            <span>
              SYSTEM ID
            </span>

            <strong>
              SNL-EP-{String(pulse + 1048).slice(-4)}
            </strong>

            <span className="hero-system-status">
              {systemStatus}
            </span>

          </div>

        </div>


        {/* ========================================
            RIGHT SIDE
            INFO ↔ VIDEO
        ======================================== */}

        <div className="hero-visual">

          {/* ======================================
              TOP LABEL
          ====================================== */}

          <div className="hero-visual-label hero-label-top">

            <span></span>

            {showVideo
              ? "LIVE PRODUCT DEMONSTRATION"
              : "THREAT DETECTION INTELLIGENCE"}

          </div>


          {/* ======================================
              HERO MEDIA STAGE
          ====================================== */}

          <div
            className={`hero-media-stage ${
              showVideo
                ? "hero-media-video"
                : "hero-media-info"
            } ${
              transitioning
                ? "hero-media-transition"
                : ""
            }`}
          >

            {/* ====================================
                INFORMATION PANEL
            ==================================== */}

            <div
              className={`hero-info-panel ${
                showVideo
                  ? "hero-info-hidden"
                  : "hero-info-visible"
              }`}
            >

              <div className="hero-info-grid"></div>


              {/* PANEL HEADER */}

              <div className="hero-info-header">

                <div>

                  <span className="hero-info-kicker">
                    CYBERSENTINELS / SIGNAL ANALYSIS
                  </span>

                  <h2>
                    See the threat
                    <br />
                    <span>before the damage.</span>
                  </h2>

                </div>


                <div className="hero-info-live">

                  <i></i>

                  SYSTEM ACTIVE

                </div>

              </div>


              {/* SIGNAL VISUALIZATION */}

              <div className="hero-signal-visual">

                <div className="signal-axis signal-axis-x"></div>

                <div className="signal-axis signal-axis-y"></div>


                <div className="signal-wave signal-wave-one"></div>

                <div className="signal-wave signal-wave-two"></div>

                <div className="signal-wave signal-wave-three"></div>


                <div className="signal-point signal-point-one">
                  <span></span>
                </div>

                <div className="signal-point signal-point-two">
                  <span></span>
                </div>

                <div className="signal-point signal-point-three">
                  <span></span>
                </div>


                <div className="signal-center">

                  <div className="signal-center-ring"></div>

                  <strong>
                    94
                  </strong>

                  <span>
                    RISK
                  </span>

                </div>

              </div>


              {/* INFORMATION CARDS */}

              <div className="hero-info-cards">

                <div className="hero-info-card">

                  <span>
                    01 / OBSERVE
                  </span>

                  <strong>
                    Endpoint activity
                  </strong>

                  <p>
                    Files, processes and network
                    behaviour are continuously monitored.
                  </p>

                </div>


                <div className="hero-info-card">

                  <span>
                    02 / CORRELATE
                  </span>

                  <strong>
                    ML + security rules
                  </strong>

                  <p>
                    Multiple signals are combined
                    into one explainable risk score.
                  </p>

                </div>


                <div className="hero-info-card hero-info-card-alert">

                  <span>
                    03 / RESPOND
                  </span>

                  <strong>
                    Threat surfaced
                  </strong>

                  <p>
                    Suspicious behaviour is flagged
                    before the attack finishes.
                  </p>

                </div>

              </div>


              {/* INFO FOOTER */}

              <div className="hero-info-footer">

                <span>
                  CONTINUOUS ANALYSIS
                </span>

                <div className="hero-info-progress">

                  <span></span>

                </div>

                <strong>
                  MONITORING
                </strong>

              </div>

            </div>


            {/* ====================================
                VIDEO PANEL
            ==================================== */}

            <div
              className={`hero-video-panel ${
                showVideo
                  ? "hero-video-visible"
                  : "hero-video-hidden"
              }`}
            >

              <div className="hero-video-header">

                <div>

                  <span>
                    SENTINELLITE / PRODUCT DEMO
                  </span>

                  <strong>
                    ENDPOINT → DETECTION → RISK → ALERT
                  </strong>

                </div>


                <div className="hero-video-status">

                  <i></i>

                  PLAYBACK

                </div>

              </div>


              <div className="hero-video-container">

                <video
                  ref={videoRef}
                  src={demoVideo}
                  muted
                  playsInline
                  controls
                  preload="metadata"
                  onEnded={handleVideoEnded}
                />

                <div className="hero-video-overlay">

                  <span>
                    LIVE DEMONSTRATION
                  </span>

                  <strong>
                    CYBERSENTINELS
                  </strong>

                </div>

              </div>


              <div className="hero-video-footer">

                <span>
                  DEMO / 01
                </span>

                <span>
                  HYBRID ML ENGINE
                </span>

                <span>
                  REAL-TIME ANALYSIS
                </span>

              </div>

            </div>


            {/* ====================================
                TRANSITION SCAN
            ==================================== */}

            <div
              className={`hero-media-scan ${
                transitioning
                  ? "scan-active"
                  : ""
              }`}
            ></div>

          </div>


          {/* ======================================
              BOTTOM LABEL
          ====================================== */}

          <div className="hero-visual-label hero-label-bottom">

            <span>
              TELEMETRY
            </span>

            <strong>
              ENCRYPTED
            </strong>

            <i></i>

            <span>
              NODE ACTIVE
            </span>

          </div>

        </div>

      </div>


      {/* ==========================================
          SCROLL INDICATOR
      ========================================== */}

      <div className="hero-scroll">

        <span>
          SCROLL TO EXPLORE
        </span>

        <div className="hero-scroll-line">

          <div></div>

        </div>

      </div>


      {/* ==========================================
          CORNER DATA
      ========================================== */}

      <div className="hero-corner-data hero-corner-left">

        <span>
          ENVIRONMENT
        </span>

        <strong>
          ENDPOINT / LOCAL
        </strong>

      </div>


      <div className="hero-corner-data hero-corner-right">

        <span>
          ENCRYPTION
        </span>

        <strong>
          AES-256
        </strong>

      </div>

    </section>
  );
}

export default Hero;
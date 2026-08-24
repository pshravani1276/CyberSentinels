import React, { useEffect, useRef, useState } from "react";

function DemoVideo() {
  const [showVideo, setShowVideo] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const videoRef = useRef(null);
  const cycleTimer = useRef(null);

  /*
    Change this path later to your actual demo video.

    Example:
    /demo/ransomDemo.mp4
  */

  const demoVideo = "/demo/ransomDemo.mp4";

  const startVideo = () => {
    clearTimeout(cycleTimer.current);

    setIsTransitioning(true);

    setTimeout(() => {
      setShowVideo(true);
      setIsTransitioning(false);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;

          videoRef.current
            .play()
            .catch(() => {});
        }
      }, 100);
    }, 600);
  };

  const returnToMonitor = () => {
    setIsTransitioning(true);

    setTimeout(() => {
      setShowVideo(false);
      setIsTransitioning(false);

      startMonitorCycle();
    }, 600);
  };

  const startMonitorCycle = () => {
    clearTimeout(cycleTimer.current);

    cycleTimer.current = setTimeout(() => {
      startVideo();
    }, 4500);
  };

  useEffect(() => {
    startMonitorCycle();

    return () => {
      clearTimeout(cycleTimer.current);
    };
  }, []);

  const handleVideoEnd = () => {
    returnToMonitor();
  };

  return (
    <section
      className="demo-video-section"
      id="demo"
    >

      <div className="demo-video-container">

        {/* =================================
            SECTION HEADER
        ================================= */}

        <div className="demo-video-header">

          <div className="demo-video-eyebrow">
            <span></span>
            SYSTEM DEMONSTRATION / 06
          </div>

          <div className="demo-video-heading">

            <h2>
              See the system
              <br />
              <span>think in real time.</span>
            </h2>

            <p>
              Watch how SentinelLite collects endpoint activity,
              detects abnormal behaviour, calculates risk and
              surfaces a security alert.
            </p>

          </div>

        </div>


        {/* =================================
            DEMO FRAME
        ================================= */}

        <div
          className={`demo-frame ${
            showVideo ? "video-active" : "monitor-active"
          } ${
            isTransitioning ? "transitioning" : ""
          }`}
        >

          {/* =================================
              TOP BAR
          ================================= */}

          <div className="demo-frame-topbar">

            <div className="demo-frame-title">
              SENTINELLITE / LIVE DEMONSTRATION
            </div>

            <div className="demo-frame-status">

              <span></span>

              {showVideo
                ? "PLAYBACK"
                : "SYSTEM MONITORING"}

            </div>

          </div>


          {/* =================================
              SCREEN CONTENT
          ================================= */}

          <div className="demo-screen">

            {/* =================================
                SECURITY MONITOR
            ================================= */}

            <div
              className={`monitor-screen ${
                showVideo ? "screen-hidden" : ""
              }`}
            >

              <div className="monitor-grid"></div>

              <div className="monitor-header">

                <div>

                  <span>
                    ENDPOINT MONITOR
                  </span>

                  <strong>
                    DESKTOP-042
                  </strong>

                </div>

                <div className="monitor-online">
                  ● ONLINE
                </div>

              </div>


              {/* RADAR */}

              <div className="monitor-radar">

                <div className="radar-circle radar-one"></div>

                <div className="radar-circle radar-two"></div>

                <div className="radar-circle radar-three"></div>

                <div className="radar-cross horizontal"></div>

                <div className="radar-cross vertical"></div>

                <div className="radar-sweep"></div>

                <div className="radar-point point-one"></div>

                <div className="radar-point point-two"></div>

                <div className="radar-point point-three"></div>

                <div className="radar-center"></div>

              </div>


              {/* MONITOR STATS */}

              <div className="monitor-stats">

                <div>

                  <span>
                    PROCESSES
                  </span>

                  <strong>
                    142
                  </strong>

                </div>

                <div>

                  <span>
                    NETWORK
                  </span>

                  <strong>
                    38
                  </strong>

                </div>

                <div>

                  <span>
                    FILE EVENTS
                  </span>

                  <strong>
                    217
                  </strong>

                </div>

                <div>

                  <span>
                    RISK
                  </span>

                  <strong className="risk-number">
                    18
                  </strong>

                </div>

              </div>


              {/* EVENT LOG */}

              <div className="monitor-events">

                <div className="monitor-event">

                  <span>
                    10:48:21
                  </span>

                  Process activity normal

                  <b>
                    OK
                  </b>

                </div>

                <div className="monitor-event">

                  <span>
                    10:48:22
                  </span>

                  Network behaviour analysed

                  <b>
                    OK
                  </b>

                </div>

                <div className="monitor-event">

                  <span>
                    10:48:24
                  </span>

                  Behavioural baseline updated

                  <b>
                    OK
                  </b>

                </div>

              </div>

            </div>


            {/* =================================
                VIDEO
            ================================= */}

            <div
              className={`video-screen ${
                showVideo ? "screen-visible" : ""
              }`}
            >

              <video
                ref={videoRef}
                src={demoVideo}
                muted
                playsInline
                controls
                onEnded={handleVideoEnd}
              />

              <div className="video-overlay">

                <div>
                  DEMO / SENTINELLITE
                </div>

                <span>
                  ENDPOINT → DETECTION → RISK → ALERT
                </span>

              </div>

            </div>


            {/* =================================
                TRANSITION SCAN
            ================================= */}

            <div
              className={`demo-scan ${
                isTransitioning ? "scan-active" : ""
              }`}
            ></div>

          </div>


          {/* =================================
              BOTTOM BAR
          ================================= */}

          <div className="demo-frame-bottom">

            <div className="demo-frame-info">

              <span>
                MODE
              </span>

              <strong>
                {showVideo
                  ? "DEMONSTRATION"
                  : "LIVE MONITOR"}
              </strong>

            </div>

            <div className="demo-frame-info">

              <span>
                ENGINE
              </span>

              <strong>
                HYBRID ML
              </strong>

            </div>

            <div className="demo-frame-info">

              <span>
                STATUS
              </span>

              <strong className="status-active">
                OPERATIONAL
              </strong>

            </div>

          </div>

        </div>


        {/* =================================
            DEMO CONTROLS
        ================================= */}

        <div className="demo-controls">

          <div className="demo-controls-copy">

            <span>
              INTERACTIVE PREVIEW
            </span>

            <p>
              The monitor automatically transitions into the
              product demonstration. You can also launch the
              demonstration manually.
            </p>

          </div>

          <button
            className="demo-button"
            onClick={startVideo}
          >

            <span className="demo-button-icon">
              ▶
            </span>

            WATCH DEMO

            <span className="demo-button-arrow">
              ↗
            </span>

          </button>

        </div>


        {/* =================================
            DEMO METRICS
        ================================= */}

        <div className="demo-metrics">

          <div>

            <span>
              01
            </span>

            <strong>
              REAL-TIME
            </strong>

            <p>
              Continuous endpoint monitoring
            </p>

          </div>

          <div>

            <span>
              02
            </span>

            <strong>
              BEHAVIOURAL
            </strong>

            <p>
              Detect deviations from baseline
            </p>

          </div>

          <div>

            <span>
              03
            </span>

            <strong>
              EXPLAINABLE
            </strong>

            <p>
              Understand every security decision
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default DemoVideo;
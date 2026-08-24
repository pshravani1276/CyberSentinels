import React, { useEffect, useState } from "react";

function FloatingElements() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString("en-GB", {
    hour12: false,
  });

  return (
    <div className="floating-elements" aria-hidden="true">

      {/* =========================
          GLOBAL SCAN
      ========================= */}

      <div className="global-scan-line"></div>


      {/* =========================
          AMBIENT PARTICLES
      ========================= */}

      <div className="telemetry-particles">

        <span className="particle particle-1"></span>
        <span className="particle particle-2"></span>
        <span className="particle particle-3"></span>
        <span className="particle particle-4"></span>
        <span className="particle particle-5"></span>
        <span className="particle particle-6"></span>
        <span className="particle particle-7"></span>
        <span className="particle particle-8"></span>

      </div>


      {/* =========================
          TOP SYSTEM DATA
      ========================= */}

      <div className="floating-coordinate coordinate-one">

        <span>
          LAT
        </span>

        <strong>
          16.7050
        </strong>

      </div>


      <div className="floating-coordinate coordinate-two">

        <span>
          LNG
        </span>

        <strong>
          74.2433
        </strong>

      </div>


      {/* =========================
          SYSTEM CLOCK
      ========================= */}

      <div className="system-clock">

        <span>
          LOCAL SYSTEM TIME
        </span>

        <strong>
          {formattedTime}
        </strong>

      </div>


      {/* =========================
          TECHNICAL RING
      ========================= */}

      <div className="technical-ring">

        <div className="technical-ring-inner"></div>

        <span className="ring-marker marker-1"></span>
        <span className="ring-marker marker-2"></span>
        <span className="ring-marker marker-3"></span>

      </div>


      {/* =========================
          DATA STREAM
      ========================= */}

      <div className="data-stream">

        <span>010101</span>
        <span>110010</span>
        <span>001101</span>
        <span>101110</span>
        <span>010011</span>
        <span>111001</span>

      </div>


      {/* =========================
          SYSTEM MARKERS
      ========================= */}

      <div className="system-marker marker-left">

        <i></i>

        <span>
          NODE / 01
        </span>

      </div>


      <div className="system-marker marker-right">

        <i></i>

        <span>
          NODE / 02
        </span>

      </div>


      {/* =========================
          BOTTOM TELEMETRY
      ========================= */}

      <div className="bottom-telemetry">

        <span>
          ENCRYPTED CHANNEL
        </span>

        <b>
          AES-256
        </b>

        <span className="telemetry-divider">
          /
        </span>

        <span>
          CONNECTION
        </span>

        <b className="telemetry-online">
          SECURE
        </b>

      </div>

    </div>
  );
}

export default FloatingElements;
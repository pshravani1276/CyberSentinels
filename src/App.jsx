import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SecuritySignals from "./components/SecuritySignals";
import ArchitectureSection from "./components/ArchitectureSection";
import DetectionSection from "./components/DetectionSection";
import ExplainabilitySection from "./components/ExplainabilitySection";
import DemoVideo from "./components/DemoVideo";
import Footer from "./components/Footer";

import "./App.css";
import "./styles/landing.css";

function App() {
  return (
    <div className="app">

      {/* =========================
          NAVIGATION
      ========================= */}
      <Navbar />

      {/* =========================
          MAIN LANDING PAGE
      ========================= */}
      <main>

        {/* HERO SECTION */}
        <Hero />

        {/* SECURITY SIGNALS SECTION */}
        <SecuritySignals />

        {/* ARCHITECTURE SECTION */}
        <ArchitectureSection />

        {/* DETECTION SECTION */}
        <DetectionSection />

        {/* EXPLAINABILITY SECTION */}
        <ExplainabilitySection />

        {/* DEMO VIDEO SECTION */}
        <DemoVideo />

      </main>

      {/* =========================
          FOOTER
      ========================= */}
      <Footer />

    </div>
  );
}

export default App;
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SecuritySignals from "./components/SecuritySignals";
import ArchitectureSection from "./components/ArchitectureSection";
import DetectionSection from "./components/DetectionSection";
import ExplainabilitySection from "./components/ExplainabilitySection";
import DemoVideo from "./components/DemoVideo";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

import "./App.css";
import "./styles/landing.css";
import "./styles/login.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const openLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  const openSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  if (showLogin) {
    return (
      <LoginPage
        onBack={() => setShowLogin(false)}
        onSignup={openSignup}
      />
    );
  }

  if (showSignup) {
    return (
      <SignupPage
        onBack={() => setShowSignup(false)}
        onLogin={openLogin}
      />
    );
  }

  return (
    <div className="app">

      <Navbar
        onLogin={openLogin}
        onSignup={openSignup}
      />

      <main>
        <Hero />

        <SecuritySignals />

        <ArchitectureSection />

        <DetectionSection />

        <ExplainabilitySection />

        <DemoVideo />
      </main>

      <Footer />

    </div>
  );
}

export default App;
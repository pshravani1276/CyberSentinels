import { useEffect, useState } from "react";

function Navbar({ onLogin, onSignup }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

      <div className="navbar-inner">

        {/* LOGO */}

        <button
          className="navbar-logo"
          onClick={() => scrollToSection("hero")}
        >

          <span className="logo-mark">
            <i></i>
            <i></i>
            <i></i>
          </span>

          <span className="logo-name">
           CyberSentinels<span></span>
          </span>

        </button>


        {/* DESKTOP NAVIGATION */}

        <div className="navbar-links">

          <button onClick={() => scrollToSection("detection")}>
            DETECTION
          </button>

          <button onClick={() => scrollToSection("architecture")}>
            ARCHITECTURE
          </button>

          <button onClick={() => scrollToSection("signals")}>
            SIGNALS
          </button>

          <button onClick={() => scrollToSection("demo")}>
            DEMO
          </button>

        </div>


        {/* RIGHT SIDE */}

        <div className="navbar-right">

          <div className="navbar-status">

            <span className="navbar-status-dot"></span>

            SYSTEM ONLINE

          </div>


          <button
            className="navbar-demo"
            onClick={() => scrollToSection("demo")}
          >
            <span>VIEW DEMO</span>
            <span>↗</span>
          </button>
          <button
            className="navbar-auth navbar-login"
            type="button"
            onClick={onLogin}
          >
            LOGIN
          </button>

          <button
            className="navbar-auth navbar-signup"
            type="button"
            onClick={onSignup}
          >
            SIGN UP
          </button>

        </div>


        {/* MOBILE BUTTON */}

        <button
          className={`navbar-menu ${
            menuOpen ? "menu-active" : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >

          <span></span>
          <span></span>

        </button>

      </div>


      {/* MOBILE MENU */}

      <div
        className={`mobile-nav ${
          menuOpen ? "mobile-nav-open" : ""
        }`}
      >

        <button onClick={() => scrollToSection("detection")}>
          <span>01</span>
          DETECTION
        </button>

        <button onClick={() => scrollToSection("architecture")}>
          <span>02</span>
          ARCHITECTURE
        </button>

        <button onClick={() => scrollToSection("signals")}>
          <span>03</span>
          SIGNALS
        </button>

        <button onClick={() => scrollToSection("demo")}>
          <span>04</span>
          DEMO
        </button>

        <div className="mobile-nav-status">
          <span></span>
          SENTINELLITE / SYSTEM ONLINE
        </div>

      </div>

    </nav>
  );
}

export default Navbar;
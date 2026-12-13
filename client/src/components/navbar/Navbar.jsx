
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaTrain,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaChevronDown,
  FaSignOutAlt
} from "react-icons/fa";
import "../../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Boolean(localStorage.getItem("token"))
  );
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("storage", checkAuth);
    window.addEventListener("auth-change", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("auth-change", checkAuth);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  }, [location.pathname, location.hash]);

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    closeMenus();

    window.dispatchEvent(new Event("auth-change"));
    navigate("/login");
  };

  const handleContact = (event) => {
    event.preventDefault();
    closeMenus();

    if (location.pathname !== "/") {
      navigate("/#contact");
      return;
    }

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const handleAbout = (event) => {
    event.preventDefault();
    closeMenus();

    if (location.pathname !== "/") {
      navigate("/#about");
      return;
    }

    const aboutSection = document.getElementById("about");

    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    } else {
      document.getElementById("home")?.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (
    <header className="rpp-navbar">
      <div className="rpp-nav-container">
        {/* LOGO */}
        <Link
          to="/"
          className="rpp-nav-logo"
          onClick={closeMenus}
        >
          <span className="rpp-logo-icon">
            <FaTrain />
          </span>

          <span className="rpp-logo-text">
            XERO<span>.2</span>
            <small>RAILWAY</small>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className={`rpp-nav-links ${
            isMenuOpen ? "rpp-nav-open" : ""
          }`}
        >
          <Link to="/" onClick={closeMenus}>
            Home
          </Link>

          <Link to="/search-train" onClick={closeMenus}>
            Search Train
          </Link>

          <a href="/#about" onClick={handleAbout}>
            About
          </a>

          <a href="/#contact" onClick={handleContact}>
            Contact
          </a>

          {/* MOBILE AUTH LINKS */}
          <div className="rpp-mobile-auth">
            {isLoggedIn ? (
              <>
                <Link to="/user-dashboard" onClick={closeMenus}>
                  My Dashboard
                </Link>

                <Link to="/my-bookings" onClick={closeMenus}>
                  My Bookings
                </Link>

                <button
                  className="rpp-mobile-logout"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenus}>
                  Login
                </Link>

                <Link
                  to="/register"
                  className="rpp-mobile-register"
                  onClick={closeMenus}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>

        {/* DESKTOP AUTH */}
        <div className="rpp-nav-actions">
          {isLoggedIn ? (
            <div className="rpp-profile-wrapper">
              <button
                className="rpp-profile-button"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                aria-expanded={isProfileOpen}
              >
                <FaUserCircle />
                <span>My Account</span>
                <FaChevronDown
                  className={`rpp-profile-arrow ${
                    isProfileOpen ? "rpp-arrow-open" : ""
                  }`}
                />
              </button>

              {isProfileOpen && (
                <div className="rpp-profile-dropdown">
                  <Link
                    to="/user-dashboard"
                    onClick={closeMenus}
                  >
                    <FaUserCircle /> My Dashboard
                  </Link>

                  <Link
                    to="/my-bookings"
                    onClick={closeMenus}
                  >
                    <FaTrain /> My Bookings
                  </Link>

                  <button onClick={handleLogout}>
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rpp-login-btn"
                onClick={closeMenus}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rpp-register-btn"
                onClick={closeMenus}
              >
                Register <span>↗</span>
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="rpp-menu-toggle"
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
            setIsProfileOpen(false);
          }}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;

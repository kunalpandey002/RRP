import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/footer/footer";
// import TrainImage from "../pages/trains.png";
import {
  FaSearch,
  FaTicketAlt,
  FaUserCircle,
  FaRobot,
  FaMapMarkedAlt,
  FaTrain,
  FaClock,
  FaBell,
  FaSignOutAlt,
  FaCalendarAlt
} from "react-icons/fa";

import "../styles/UserDashboard.css";

function UserDashboard() {

  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [time, setTime] = useState("");

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const userData = JSON.parse(localStorage.getItem("user"));

    if (userData) {
      setUser(userData);
    }

    const interval = setInterval(() => {

      const now = new Date();

      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })
      );

    }, 1000);

    return () => clearInterval(interval);

  }, [navigate]);

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

  };

  return (
    <>
      <div className="dashboard">

        {/*================ HEADER ================*/}

        <header className="dashboard-header">

          <div className="header-left">

            <div className="user-avatar">
              👤
            </div>

            <div>

              <span className="welcome-text">
                Welcome Back
              </span>

              <h2>
                {user?.fullName || "User"}
              </h2>

              <p className="dashboard-date">
                <FaCalendarAlt />
                {new Date().toDateString()}
              </p>

            </div>

          </div>

          <div className="header-right">

            <div className="live-time">

              <FaClock />

              <span>{time}</span>

            </div>

            <button onClick={handleLogout}>

              <FaSignOutAlt />

              Logout

            </button>

          </div>

        </header>

        {/*================ HERO SECTION ================*/}

        <div className="dashboard-hero">

          {/* LEFT */}

          <div className="hero-main">

            <div className="hero-tag">

              🚆 Smart Railway Dashboard

            </div>

            <h1>

              Xero.2 Railway
              <br />
              Reservation System

            </h1>

            <p>

              Fast • Secure • Smart Railway Booking Experience

            </p>

            <div className="hero-buttons">

              <button
                onClick={() => navigate("/search-train")}
              >
                🔍 Search Train
              </button>

              <button
                onClick={() => navigate("/my-bookings")}
              >
                🎫 My Tickets
              </button>

            </div>

          </div>

          {/* CENTER */}

          <div className="hero-train">

            {/* <img src={TrainsImage} alt="Train" /> */}

          </div>

          {/* RIGHT */}

          <div className="hero-status">

            <h3>

              Live Status

            </h3>

            <div className="status-item">

              <span>Current Train</span>

              <strong>Vande Bharat</strong>

            </div>

            <div className="status-item">

              <span>Platform</span>

              <strong>4</strong>

            </div>

            <div className="status-item">

              <span>Departure</span>

              <strong>08:30 AM</strong>

            </div>

            <div className="status-item">

              <span>Status</span>

              <strong className="running">
                🟢 On Time
              </strong>

            </div>

          </div>

        </div>

        {/*================ STATS ================*/}

        <div className="stats-grid">

          <div className="stat-card">

            <h1>12</h1>

            <p>Total Booking</p>

          </div>

          <div className="stat-card">

            <h1>3</h1>

            <p>Upcoming</p>

          </div>

          <div className="stat-card">

            <h1>8</h1>

            <p>Completed</p>

          </div>

          <div className="stat-card">

            <h1>1</h1>

            <p>Cancelled</p>

          </div>

        </div>
        {/*================ QUICK ACTIONS ================*/}

        <div className="dashboard-body">

          <div
            className="card"
            onClick={() => navigate("/search-train")}
          >
            <FaSearch className="dash-icon" />
            <h3>Search Train</h3>
            <p>Find trains, routes and availability.</p>
          </div>

          <div
            className="card"
            onClick={() => navigate("/my-bookings")}
          >
            <FaTicketAlt className="dash-icon" />
            <h3>My Bookings</h3>
            <p>View and manage your booked tickets.</p>
          </div>

          <div className="card">
            <FaUserCircle className="dash-icon" />
            <h3>Profile</h3>
            <p>Manage your personal account.</p>
          </div>

          <div
            className="card"
            onClick={() => navigate("/railway-map")}
          >
            <FaMapMarkedAlt className="dash-icon" />
            <h3>Railway Map</h3>
            <p>Explore railway routes and stations.</p>
          </div>

          <div className="card">
            <FaTrain className="dash-icon" />
            <h3>Live Train</h3>
            <p>Track live running train status.</p>
          </div>

          <div
            className="card"
            onClick={() => navigate("/ai-assistant")}
          >
            <FaRobot className="dash-icon" />
            <h3>Xero.2 AI</h3>
            <p>Ask anything about Indian Railways.</p>
          </div>

        </div>

        {/*================ JOURNEY ANALYTICS ================*/}

        <div className="journey-card">

          <div className="journey-left">

            <h2>🚆 Next Journey</h2>

            <h3>Vande Bharat Express</h3>

            <p>Delhi ➜ Lucknow</p>

            <p>Departure : 08:30 AM</p>

            <p>Coach : B2</p>

            <p>Seat : 32</p>

          </div>

          <div className="journey-right">

            <div className="journey-circle">

              <h1>87%</h1>

              <span>Journey Ready</span>

            </div>

          </div>

        </div>

        {/*================ RECENT BOOKINGS ================*/}

        <div className="recent-bookings">

          <div className="recent-header">

            <h2>

              <FaTicketAlt />

              Recent Booking

            </h2>

          </div>

          <div className="recent-card">

            <div>

              <strong>

                Vande Bharat Express

              </strong>

              <p>

                Delhi ➜ Lucknow

              </p>

            </div>

            <div>

              <span>

                Tomorrow

              </span>

            </div>

            <div>

              <span>

                Seat B2-32

              </span>

            </div>

            <div>

              <span className="status-running">

                Confirmed

              </span>

            </div>

          </div>

        </div>
        {/*================ NOTIFICATIONS ================*/}

        <div className="dashboard-bottom">

          {/* Left Side */}

          <div className="notification-box">

            <h2>

              <FaBell />

              Latest Notifications

            </h2>

            <div className="notify-item">

              <span className="notify-dot"></span>

              <p>
                Your next journey starts tomorrow at
                <strong> 08:30 AM</strong>.
              </p>

            </div>

            <div className="notify-item">

              <span className="notify-dot"></span>

              <p>

                Platform information will be available
                30 minutes before departure.

              </p>

            </div>

            <div className="notify-item">

              <span className="notify-dot"></span>

              <p>

                AI Assistant is available 24×7 for all railway queries.

              </p>

            </div>

          </div>

          {/* Right Side */}

          <div className="tips-card">

            <h2>

              🚆 Railway Tips

            </h2>

            <ul>

              <li>

                ✔ Reach station at least 30 minutes early.

              </li>

              <li>

                ✔ Carry a valid ID proof during travel.

              </li>

              <li>

                ✔ Keep your ticket downloaded offline.

              </li>

              <li>

                ✔ Check platform number before departure.

              </li>

              <li>

                ✔ Use Xero.2 AI for instant railway help.

              </li>

            </ul>

          </div>

        </div>

        {/*================ FOOTER SPACE ================*/}

        <div className="dashboard-footer">

          <h3>

            🚄 Xero.2 Railway Reservation Portal

          </h3>

          <p>

            Smart • Secure • Fast Railway Booking Experience

          </p>

        </div>

      </div>

      <Footer />

    </>



  );

}

export default UserDashboard;
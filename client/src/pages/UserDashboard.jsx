import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/footer/Footer";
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

      {/* ================= HEADER ================= */}

      <header className="dashboard-header">

        <div>

          <h2>
            Welcome {user?.fullName || "User"} 👋
          </h2>

          <p className="dashboard-date">
            <FaCalendarAlt /> {new Date().toDateString()}
          </p>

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

      {/* ================= NEXT JOURNEY ================= */}

      <div className="journey-card">

        <div>

          <h2>🚆 Next Journey</h2>

          <h3>Vande Bharat Express</h3>

          <p>Delhi ➜ Lucknow</p>

          <p>Departure : 08:30 AM</p>

          <p>Seat : B2 - 32</p>

        </div>

        <div className="journey-buttons">

          <button>View Ticket</button>

          <button>Track Train</button>

        </div>

      </div>

      {/* ================= STATS ================= */}

      <div className="stats-grid">

        <div className="stat-card">

          <h1>12</h1>

          <p>Total Bookings</p>

        </div>

        <div className="stat-card">

          <h1>3</h1>

          <p>Upcoming Trips</p>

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

      {/* ================= SERVICES ================= */}

      <div className="dashboard-body">

        <div
          className="card"
          onClick={() => navigate("/search-train")}
        >

          <FaSearch className="dash-icon" />

          <h3>Search Train</h3>

          <p>Find available trains.</p>

        </div>

        <div
          className="card"
          onClick={() => navigate("/my-bookings")}
        >

          <FaTicketAlt className="dash-icon" />

          <h3>My Bookings</h3>

          <p>View booked tickets.</p>

        </div>

        <div className="card">

          <FaUserCircle className="dash-icon" />

          <h3>Profile</h3>

          <p>Manage your account.</p>

        </div>

        <div
          className="card"
          onClick={() => navigate("/railway-map")}
          style={{ cursor: "pointer" }}
        >

          <FaMapMarkedAlt className="dash-icon" />

          <h3>Railway Map</h3>

          <p>Open railway map.</p>

        </div>
        <div className="card">

          <FaTrain className="dash-icon" />

          <h3>Live Train</h3>

          <p>Track train location.</p>

        </div>

        <div
          className="card"
          onClick={() => navigate("/ai-assistant")}
        >
          <FaRobot className="dash-icon" />

          <h3>Xero.2 Railway AI</h3>

          <p>Talk with Railway AI.</p>

        </div>

      </div>

      {/* ================= RECENT BOOKINGS ================= */}

      <div className="recent-bookings">

        <h2>Recent Bookings</h2>

        <div className="recent-card">

          <strong>Vande Bharat Express</strong>

          <p>Delhi ➜ Lucknow</p>

          <span>Tomorrow | Seat B2-32</span>

        </div>

      </div>

      {/* ================= NOTIFICATIONS ================= */}

      <div className="notification-box">

        <h2>

          <FaBell />

          Notifications

        </h2>

        <p>

          ✅ Your next journey starts tomorrow at 08:30 AM.

        </p>

      </div>

    </div>
    <Footer/>
</>
  );

}

export default UserDashboard;

import { Link } from "react-router-dom";
import "../../styles/Footer.css";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTrain
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section footer-brand">
          <h2 className="footer-logo">
            <FaTrain />
            <span>Xero.2 Railway</span>
          </h2>

          <p>
            India's Smart Railway Reservation Platform.
            Book train tickets quickly, securely and effortlessly
            with our AI-powered reservation system developed by
            Kunal Pandey - XERO.2.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/search-train">Search Train</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Our Services</h3>

          <ul>
            <li><Link to="/search-train">Train Search</Link></li>
            <li><Link to="/search-train">Ticket Booking</Link></li>
            <li>Ticket Cancellation</li>
            <li><Link to="/my-bookings">My Bookings</Link></li>
            <li>Railway AI Assistant</li>
          </ul>
        </div>

        <div className="footer-section footer-social">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>

          <div className="footer-contact">
            <a href="mailto:support@xerorailway.com">
              support@xerorailway.com
            </a>

            <a href="mailto:kunalpandit0620056b@gmail.com">
              kunalpandit0620056b@gmail.com
            </a>

            <a href="tel:+918115026277">
              +91 8115026277
            </a>
          </div>
        </div>

      </div>

      <div className="footer-line" />

      <div className="footer-bottom">
        <p>
          © 2026 Xero.2 Railway Reservation System.
          All Rights Reserved.
        </p>

        <p>
          Designed & Developed by <span>Kunal Pandey</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;

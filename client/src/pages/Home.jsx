import Navbar from "../components/navbar/Navbar";
import "../styles/Home.css";
import { useNavigate } from "react-router-dom";
import Footer from "../components/footer/Footer";

function Home() {
  const navigate = useNavigate();

  const handleBookJourney = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/register");
    } else {
      navigate("/search-train");
    }
  };

  return (
    <>
      <Navbar />

      <section className="hero" id="home">
        <div className="hero-content">

          <span className="heros-tag">
            🚄 India's Smart Railway Booking Platform
          </span>

          <h1>
            Xero.2 Railway
            <br />
            Reservation System
          </h1>

          <p>
            Fast • Secure • Easy • Secure Ticket Booking Experience
          </p>

          <div className="hero-buttons">
            <button
              className="hero-btn"
              onClick={handleBookJourney}
            >
              🚆 Book Your Journey
            </button>
          </div>

          <div className="hero-features">

            <div className="feature-card">
              <span>⚡</span>
              <h3>Fast Booking</h3>
              <p>Instant ticket confirmation within seconds.</p>
            </div>

            <div className="feature-card">
              <span>🔒</span>
              <h3>100% Secure</h3>
              <p>Safe payment and protected booking system.</p>
            </div>

            <div className="feature-card">
              <span>🤖</span>
              <h3>AI Assistant</h3>
              <p>24×7 Railway AI support for every passenger.</p>
            </div>

          </div>

        </div>
      </section>
      <section className="about-section" id="about">

  <div className="about-container">

    <h2>About Xero Railway</h2>

    <p>
      Xero Railway is a modern Railway Reservation Platform that allows passengers
      to search trains, book tickets, cancel bookings, check PNR status and
      get instant help from an AI Assistant. Our goal is to provide a fast,
      secure and hassle-free railway booking experience.
    </p>

    <div className="about-cards">

      <div className="about-card">
        🚆
        <h3>1500+</h3>
        <p>Daily Trains</p>
      </div>

      <div className="about-card">
        👥
        <h3>25K+</h3>
        <p>Happy Users</p>
      </div>

      <div className="about-card">
        🤖
        <h3>24×7</h3>
        <p>AI Support</p>
      </div>

      <div className="about-card">
        ⭐
        <h3>99%</h3>
        <p>User Satisfaction</p>
      </div>

    </div>

  </div>

</section>
     <div id="contact">
  <Footer />
</div>

    </>
  );
}

export default Home;
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Payment.css";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const [method, setMethod] = useState("upi");
  const [loading, setLoading] = useState(false);

  const trainId = location.state?.train;
  const bookingData = location.state?.bookingData;

  const fare = Number(location.state?.fare || 0);
  const gst = 50;
  const convenienceFee = 30;
  const total = fare + gst + convenienceFee;

  const handlePayment = async () => {
    if (!trainId || !bookingData) {
      alert("Booking information missing. Please start booking again.");
      navigate("/search-train");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login before booking.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://rrp-z2yc.onrender.com/api/booking/create",
        {
          train: trainId,
          passengerName: bookingData.passengerName,
          age: bookingData.age,
          gender: bookingData.gender,
          journeyDate: bookingData.journeyDate,
          seatNumber: bookingData.seatNumber
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      if (response.data.success) {
        alert("Payment Successful ✅\nTicket Booked Successfully 🎫");

        navigate("/my-bookings");
      } else {
        alert(response.data.message || "Booking Failed");
      }
    } catch (error) {
      console.log(
        "Booking Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Payment successful but ticket booking failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <div className="payment-left">
          <h2>Booking Summary</h2>

          <div className="booking-card">
            <p>
              <strong>Train ID :</strong> {trainId}
            </p>

            <p>
              <strong>Passenger :</strong>{" "}
              {bookingData?.passengerName || "Not Available"}
            </p>

            <p>
              <strong>Age :</strong>{" "}
              {bookingData?.age || "Not Available"}
            </p>

            <p>
              <strong>Gender :</strong>{" "}
              {bookingData?.gender || "Not Available"}
            </p>

            <p>
              <strong>Journey Date :</strong>{" "}
              {bookingData?.journeyDate || "Not Available"}
            </p>

            <p>
              <strong>Seat :</strong>{" "}
              {bookingData?.seatNumber || "Not Available"}
            </p>
          </div>

          <h2>Payment Method</h2>

          <div className="payment-methods">
            <button
              type="button"
              className={method === "upi" ? "active" : ""}
              onClick={() => setMethod("upi")}
            >
              📱 UPI
            </button>

            <button
              type="button"
              className={method === "card" ? "active" : ""}
              onClick={() => setMethod("card")}
            >
              💳 Card
            </button>

            <button
              type="button"
              className={method === "netbanking" ? "active" : ""}
              onClick={() => setMethod("netbanking")}
            >
              🏦 Net Banking
            </button>

            <button
              type="button"
              className={method === "wallet" ? "active" : ""}
              onClick={() => setMethod("wallet")}
            >
              👛 Wallet
            </button>
          </div>

          {method === "upi" && (
            <div className="payment-form">
              <input
                type="text"
                placeholder="Enter UPI ID"
              />
            </div>
          )}

          {method === "card" && (
            <div className="payment-form">
              <input
                type="text"
                placeholder="Card Number"
              />

              <input
                type="text"
                placeholder="Card Holder Name"
              />

              <div className="card-row">
                <input
                  type="text"
                  placeholder="MM/YY"
                />

                <input
                  type="password"
                  placeholder="CVV"
                />
              </div>
            </div>
          )}

          {method === "netbanking" && (
            <div className="payment-form">
              <select defaultValue="">
                <option value="" disabled>
                  Select Bank
                </option>

                <option>SBI</option>
                <option>HDFC</option>
                <option>ICICI</option>
                <option>PNB</option>
              </select>
            </div>
          )}

          {method === "wallet" && (
            <div className="payment-form">
              <select defaultValue="">
                <option value="" disabled>
                  Select Wallet
                </option>

                <option>Paytm</option>
                <option>PhonePe Wallet</option>
                <option>Amazon Pay</option>
              </select>
            </div>
          )}
        </div>

        <div className="payment-right">
          <h2>Fare Details</h2>

          <div className="fare-card">
            <div>
              <span>Ticket Fare</span>
              <span>₹{fare}</span>
            </div>

            <div>
              <span>GST</span>
              <span>₹{gst}</span>
            </div>

            <div>
              <span>Convenience Fee</span>
              <span>₹{convenienceFee}</span>
            </div>

            <hr />

            <div className="total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button
              type="button"
              className="pay-btn"
              onClick={handlePayment}
              disabled={loading}
            >
              {loading
                ? "Processing..."
                : `Pay ₹${total}`}
            </button>

            <p className="secure-text">
              🔒 100% Secure Payment | SSL Encrypted | Safe & Trusted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
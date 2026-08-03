import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/BookTicket.css";
import Footer from "../components/footer/Footer";

function BookTicket() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    passengerName: "",
    age: "",
    gender: "",
    journeyDate: "",
    seatNumber: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleProceedPayment = () => {

    if (
      !formData.passengerName ||
      !formData.age ||
      !formData.gender ||
      !formData.journeyDate ||
      !formData.seatNumber
    ) {
      alert("Please fill all passenger details.");
      return;
    }

    navigate("/payment", {
      state: {
        train: id,
        bookingData: formData
      }
    });

  };

  return (
    <>
      <div className="booking-page">

        <div className="booking-container">

          <div className="booking-left">
            <div className="blob1"></div>
            <div className="blob2"></div>
            <div className="blob3"></div>
            <div className="blob4"></div>

            <div className="booking-title">

              <h1>🚆 Book Your Journey</h1>

              <p>
                Fill passenger details to continue with your railway booking.
              </p>

            </div>

            <form className="booking-form">

              <div className="input-group">

                <label>Passenger Name</label>

                <input
                  type="text"
                  name="passengerName"
                  placeholder="Enter Passenger Name"
                  value={formData.passengerName}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-row">

                <div className="input-group">

                  <label>Age</label>

                  <input
                    type="number"
                    name="age"
                    placeholder="Enter Age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="input-group">

                  <label>Gender</label>

                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >

                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>

                  </select>

                </div>

              </div>

              <div className="form-row">

                <div className="input-group">

                  <label>Journey Date</label>

                  <input
                    type="date"
                    name="journeyDate"
                    value={formData.journeyDate}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="input-group">

                  <label>Seat Number</label>

                  <input
                    type="text"
                    name="seatNumber"
                    placeholder="Ex : A1-25"
                    value={formData.seatNumber}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              <button
                type="button"
                onClick={handleProceedPayment}
              >
                Proceed To Payment →
              </button>

            </form>

          </div>
          <div className="booking-right">

            <div className="summary-card">

              <div className="summary-header">

                <h2>Journey Summary</h2>

                <p>Review your booking details before payment.</p>

              </div>

              <div className="summary-item">

                <span>🚆 Train</span>

                <strong>Selected Train</strong>

              </div>

              <div className="summary-item">

                <span>👤 Passenger</span>

                <strong>
                  {formData.passengerName || "Not Entered"}
                </strong>

              </div>

              <div className="summary-item">

                <span>📅 Journey Date</span>

                <strong>
                  {formData.journeyDate || "Not Selected"}
                </strong>

              </div>

              <div className="summary-item">

                <span>💺 Seat Number</span>

                <strong>
                  {formData.seatNumber || "Not Selected"}
                </strong>

              </div>

            </div>

            <div className="info-card">

              <h3>Why Choose Our Railway?</h3>

              <ul>

                <li>✅ Secure Online Booking</li>

                <li>✅ Instant Ticket Confirmation</li>

                <li>✅ Easy Ticket Cancellation</li>

                <li>✅ Fast & Safe Payment</li>

                <li>✅ 24×7 Customer Support</li>

              </ul>

            </div>

            <div className="info-card">

              <h3>Railway Guidelines</h3>

              <ul>

                <li>🪪 Carry a valid Government ID.</li>

                <li>⏰ Reach the station at least 30 minutes early.</li>

                <li>📱 Keep your PNR and booking details ready.</li>

                <li>🚭 Follow railway safety rules during travel.</li>

              </ul>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </>

  );

}

export default BookTicket;
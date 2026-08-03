import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Payment.css";

function Payment() {

    const navigate = useNavigate();

    const [method, setMethod] = useState("upi");

    const booking = {

        trainName: "Vande Bharat Express",

        trainNumber: "22436",

        from: "New Delhi",

        to: "Lucknow",

        date: "12 Aug 2026",

        passenger: "Rahul Kumar",

        seat: "B2 - 21",

        fare: 1450

    };

    const handlePayment = () => {

        alert("Payment Successful ✅");

        navigate("/my-bookings");

    };

    return (

        <div className="payment-page">

            <div className="payment-container">

                <div className="payment-left">

                    <h2>Booking Summary</h2>

                    <div className="booking-card">

                        <p><strong>Train :</strong> {booking.trainName}</p>

                        <p><strong>Train No :</strong> {booking.trainNumber}</p>

                        <p><strong>From :</strong> {booking.from}</p>

                        <p><strong>To :</strong> {booking.to}</p>

                        <p><strong>Date :</strong> {booking.date}</p>

                        <p><strong>Passenger :</strong> {booking.passenger}</p>

                        <p><strong>Seat :</strong> {booking.seat}</p>

                    </div>

                    <h2>Payment Method</h2>

                    <div className="payment-methods">

                        <button
                            className={method === "upi" ? "active" : ""}
                            onClick={() => setMethod("upi")}
                        >
                            📱 UPI
                        </button>

                        <button
                            className={method === "card" ? "active" : ""}
                            onClick={() => setMethod("card")}
                        >
                            💳 Card
                        </button>

                        <button
                            className={method === "netbanking" ? "active" : ""}
                            onClick={() => setMethod("netbanking")}
                        >
                            🏦 Net Banking
                        </button>

                        <button
                            className={method === "wallet" ? "active" : ""}
                            onClick={() => setMethod("wallet")}
                        >
                            👛 Wallet
                        </button>

                    </div>

                    {

                        method === "upi" && (

                            <div className="payment-form">

                                <input placeholder="Enter UPI ID" />

                            </div>

                        )

                    }

                    {

                        method === "card" && (

                            <div className="payment-form">

                                <input placeholder="Card Number" />

                                <input placeholder="Card Holder Name" />

                                <div className="card-row">

                                    <input placeholder="MM/YY" />

                                    <input placeholder="CVV" />

                                </div>

                            </div>

                        )

                    }

                    {

                        method === "netbanking" && (

                            <div className="payment-form">

                                <select>

                                    <option>Select Bank</option>

                                    <option>SBI</option>

                                    <option>HDFC</option>

                                    <option>ICICI</option>

                                    <option>PNB</option>

                                </select>

                            </div>

                        )

                    }

                    {

                        method === "wallet" && (

                            <div className="payment-form">

                                <select>

                                    <option>Select Wallet</option>

                                    <option>Paytm</option>

                                    <option>PhonePe Wallet</option>

                                    <option>Amazon Pay</option>

                                </select>

                            </div>

                        )

                    }

                </div>

                <div className="payment-right">

                    <h2>Fare Details</h2>

                    <div className="fare-card">

                        <div>

                            <span>Ticket Fare</span>

                            <span>₹{booking.fare}</span>

                        </div>

                        <div>

                            <span>GST</span>

                            <span>₹50</span>

                        </div>

                        <div>

                            <span>Convenience Fee</span>

                            <span>₹30</span>

                        </div>

                        <hr />

                        <div className="total">

                            <span>Total</span>

                            <span>₹1530</span>

                        </div>

                        <button
                            className="pay-btn"
                            onClick={handlePayment}
                        >
                            Pay ₹1530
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
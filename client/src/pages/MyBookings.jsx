import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/MyBookings.css";
import jsPDF from "jspdf";
import Footer from "../components/footer/Footer";

function MyBookings() {

    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        fetchBookings();

    }, []);

    const fetchBookings = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(
                "https://rrp-z2yc.onrender.com/api/booking/my-bookings",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBookings(res.data.bookings);

        } catch (error) {

            console.log(error);

        }

    };
    const handleCancel = async (id) => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.put(
                `https://rrp-z2yc.onrender.com/api/booking/cancel/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(res.data.message);

            fetchBookings();

        } catch (error) {

            alert(error.response?.data?.message || "Cancellation Failed");

        }

    };


    const downloadTicket = (booking) => {

        try {

            const doc = new jsPDF();

            doc.setFontSize(20);
            doc.text("Railway Reservation Portal", 20, 20);

            doc.setFontSize(14);
            doc.text(`Passenger: ${booking.passengerName}`, 20, 40);
            doc.text(`Train: ${booking.train.trainName}`, 20, 50);
            doc.text(`PNR: ${booking.pnr}`, 20, 60);

            doc.save("ticket.pdf");

        } catch (error) {

            console.log(error);
            alert(error.message);

        }

    };
    return (
        <>

        <div className="my-bookings">

            <h2>My Bookings</h2>

            {

                bookings.length === 0 ?

                    <p className="no-booking">
                        No Bookings Found
                    </p>

                    :

                    bookings.map((booking) => (

                        <div
                            className="booking-card"
                            key={booking._id}
                        >

                            <div className="booking-header">

                                <h3>
                                    🚄 {booking.train.trainName}
                                </h3>

                                <div className="status">
                                    {booking.bookingStatus}
                                </div>

                            </div>

                            <div className="route">

                                <span>
                                    📍 {booking.train.source}
                                </span>

                                <hr />

                                <span>
                                    📍 {booking.train.destination}
                                </span>

                            </div>

                            <div className="booking-body">

                                <div className="booking-item">

                                    <span>Passenger</span>

                                    <strong>
                                        {booking.passengerName}
                                    </strong>

                                </div>

                                <div className="booking-item">

                                    <span>Train Number</span>

                                    <strong>
                                        {booking.train.trainNumber}
                                    </strong>

                                </div>

                                <div className="booking-item">

                                    <span>PNR Number</span>

                                    <strong>
                                        {booking.pnr}
                                    </strong>

                                </div>

                                <div className="booking-item">

                                    <span>Seat Number</span>

                                    <strong>
                                        {booking.seatNumber}
                                    </strong>

                                </div>

                                <div className="booking-item">

                                    <span>Journey Date</span>

                                    <strong>
                                        {booking.journeyDate.substring(0, 10)}
                                    </strong>

                                </div>

                                <div className="booking-item">

                                    <span>Fare</span>

                                    <strong>
                                        ₹{booking.train.fare}
                                    </strong>

                                </div>

                            </div>

                            <div className="booking-footer" style={{ position: "relative", zIndex: "9999" }}>

                                <button
                                    className="download-btn"
                                    onClick={() => {
                                        alert("Ticket Downloading...");
                                        downloadTicket(booking);
                                    }}
                                >
                                    Download Ticket
                                </button>

                                <button
                                    className="cancel-btn"
                                    onClick={() => handleCancel(booking._id)}
                                    disabled={booking.bookingStatus === "Cancelled"}
                                >
                                    {
                                        booking.bookingStatus === "Cancelled"
                                            ?
                                            "Cancelled"
                                            :
                                            "Cancel Ticket"
                                    }
                                </button>

                            </div>

                        </div>

                    ))

            }

        </div>
<Footer/>
</>
    );

}

export default MyBookings;
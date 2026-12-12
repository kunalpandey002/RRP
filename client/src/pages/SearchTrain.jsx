import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "../components/footer/Footer";
import "../styles/SearchTrain.css";

function SearchTrain() {

    const [source, setSource] = useState("");
    const [destination, setDestination] = useState("");
    const [trains, setTrains] = useState([]);

    const navigate = useNavigate();

    const handleSearch = async () => {

        try {

            const res = await axios.get(
                `https://rrp-z2yc.onrender.com/api/train/search?source=${source}&destination=${destination}`
            );

            setTrains(res.data.trains);

        } catch (error) {

            console.log(error);
            alert("No Train Found");

        }

    };

    const swapStations = () => {

        const temp = source;
        setSource(destination);
        setDestination(temp);

    };

    return (

        <>

            <div className="search-page">
{/* 
                <div className="search-bg-circle circle1"></div>
                <div className="search-bg-circle circle2"></div> */}

                <div className="search-wrapper">

                    <div className="search-hero">

                        <div className="hero-badge">
                            🚆 Railway Reservation Portal
                        </div>

                        <h1>
                            Find Your Perfect
                            <span>Train Journey</span>
                        </h1>

                        <p>
                            Search trains across India with real-time availability, secure ticket booking and a premium travel experience.
                        </p>

                    </div>

                    <div className="search-card">

                        <div className="search-fields">

                            <div className="field">

                                <label>
                                    From Station
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter Source Station"
                                    value={source}
                                    onChange={(e) => setSource(e.target.value)}
                                />

                            </div>

                            <button
                                className="swap-btn"
                                onClick={swapStations}
                                title="Swap Stations"
                            >
                                ⇄
                            </button>

                            <div className="field">

                                <label>
                                    To Station
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter Destination Station"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                />

                            </div>

                        </div>

                        <button
                            className="search-btn"
                            onClick={handleSearch}
                        >
                            🔍 Search Train
                        </button>

                    </div>

                    <div className="stats">
                        <div className="stat-card">
                            <h2>13000+</h2>
                            <p>Daily Trains</p>
                        </div>

                        <div className="stat-card">
                            <h2>8000+</h2>
                            <p>Railway Stations</p>
                        </div>

                        <div className="stat-card">
                            <h2>24×7</h2>
                            <p>Booking Support</p>
                        </div>

                    </div>

                    <div className="train-list">

                        {trains.length === 0 ? (
                            <div className="empty-state">

                                <div className="empty-icon">
                                    🚆
                                </div>

                                <h2>
                                    Search Your Journey
                                </h2>

                                <p>
                                    Enter your source and destination stations to view available trains with live seat availability and ticket fares.
                                </p>

                            </div>
                        ) : (

                            trains.map((train) => (

                                <div
                                    className="train-card"
                                    key={train._id}
                                >

                                    <div className="train-header">

                                        <div>

                                            <h2>
                                                {train.trainName}
                                            </h2>

                                            <span>
                                                Train No : {train.trainNumber}
                                            </span>

                                        </div>

                                        <div className="status">
                                            🟢 On Time
                                        </div>

                                    </div>

                                    <div className="route-section">

                                        <div className="station">

                                            <h3>
                                                {train.source}
                                            </h3>

                                            <span>
                                                Source
                                            </span>

                                        </div>

                                        <div className="route-track">

                                            <div className="dot"></div>

                                            <div className="track"></div>

                                            <div className="dot"></div>

                                        </div>

                                        <div className="station">

                                            <h3>
                                                {train.destination}
                                            </h3>

                                            <span>
                                                Destination
                                            </span>

                                        </div>

                                    </div>

                                    <div className="details-grid">

                                        <div className="detail-card">

                                            <div>
                                                🕒
                                            </div>

                                            <p>
                                                Departure
                                            </p>

                                            <h4>
                                                {train.departureTime}
                                            </h4>

                                        </div>

                                        <div className="detail-card">

                                            <div>
                                                🏁
                                            </div>

                                            <p>
                                                Arrival
                                            </p>

                                            <h4>
                                                {train.arrivalTime}
                                            </h4>

                                        </div>

                                        <div className="detail-card">

                                            <div>
                                                💺
                                            </div>

                                            <p>
                                                Available Seats
                                            </p>

                                            <h4>
                                                {train.availableSeats}
                                            </h4>

                                        </div>

                                        <div className="detail-card">

                                            <div>
                                                💰
                                            </div>

                                            <p>
                                                Fare
                                            </p>

                                            <h4>
                                                ₹{train.fare}
                                            </h4>

                                        </div>

                                    </div>

                                    <div className="book-area">

                                        <button
                                            className="book-btn"
                                            onClick={() => navigate(`/book-ticket/${train._id}`)}
                                        >
                                            🎟 Book Ticket
                                        </button>

                                    </div>

                                </div>

                            ))

                        )}

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default SearchTrain;
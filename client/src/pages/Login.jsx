import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import Footer from "../components/footer/footer";
import trainImage from "../assets/train.png";
function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const res = await axios.post(
                "https://rrp-z2yc.onrender.com/api/auth/login",
                formData
            );

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            alert("Login Successful");

            navigate("/user-dashboard");

        }
        catch (error) {

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (
        <>

            <div className="login-page">

                <div className="login-container">

                    {/* LEFT PANEL */}

                    <div className="login-left">

                        <button
                            className="back-btn"
                            onClick={() => navigate("/")}
                        >
                            ← Back to Home
                        </button>

                        <div className="left-content">

                            <h1>
                                Railway
                                <span>Reservation</span>
                                Portal
                            </h1>

                            <p>
                                Book Your Journey
                                <br />
                                Fast • Secure • Easy
                            </p>

                       <div className="railway-icon">
    🚆
</div>

                            <div className="floating-card card1">

                                <h3>2500+</h3>

                                <span>Available Trains</span>

                            </div>

                            <div className="floating-card card2">

                                <h3>Live</h3>

                                <span>Train Status</span>

                            </div>

                            <div className="bottom-users">

                                <div className="user-box">

                                    🚆

                                    <span>
                                        Fast Booking
                                    </span>

                                </div>

                                <div className="user-box">

                                    🎫

                                    <span>
                                        Secure Ticket
                                    </span>

                                </div>

                                <div className="user-box">

                                    📍

                                    <span>
                                        Live Tracking
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT PANEL */}

                    <div className="login-right">

                        <form
                            className="login-form"
                            onSubmit={handleSubmit}
                        >

                            <h2>
                                Start Your
                                <br />
                                Journey.
                            </h2>

                            <div className="input-box">

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="input-box password-box">

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />

                                <span
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    👁
                                </span>

                            </div>

                            <button type="submit">

                                Login

                            </button>

                            <div className="register-link">

                                Already have an account?

                                <span
                                    onClick={() =>
                                        navigate("/register")
                                    }
                                >
                                    Register
                                </span>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

            <Footer />

        </>
    );

}

export default Login;
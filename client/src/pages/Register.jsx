import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Register.css";
import Footer from "../components/footer/footer";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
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
                "https://rrp-z2yc.onrender.com/api/auth/register",
                formData
            );

            alert(res.data.message);

            setFormData({
                fullName: "",
                email: "",
                phone: "",
                password: ""
            });

            navigate("/login");

        }

        catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );

        }

    };

    return (

        <>

            <div className="register-page">

                <div className="register-container">

                    <div className="register-left">

                        <div className="left-top">

                            <div className="logo-box">
                                🚆
                            </div>

                            <h1>
                                Railway
                                <span>Portal</span>
                            </h1>

                            <p>
                                Create your railway account and enjoy secure ticket booking,
                                live train status and a smooth travel experience across India.
                            </p>

                        </div>

                        <div className="color-dots">

                            <span className="blue"></span>

                            <span className="cyan"></span>

                            <span className="orange"></span>

                        </div>

                        <div className="left-bottom">

                            <p>
                                Already have an account?
                            </p>

                            <span
                                onClick={() => navigate("/login")}
                            >
                                Login Now
                            </span>

                        </div>

                    </div>

                    <div className="register-right">

                        <form
                            className="register-form"
                            onSubmit={handleSubmit}
                        >

                            <h2>
                                Create your account
                            </h2>

                            <div className="input-group">

                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="input-group">

                                <label>Email Address</label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="input-group">

                                <label>Phone Number</label>

                                <input
                                    type="text"
                                    name="phone"
                                    placeholder="Enter phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="input-group">

                                <label>Password</label>

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <label className="terms">

                                <input
                                    type="checkbox"
                                    required
                                />

                                <span>
                                    I agree to Terms &
                                    Conditions
                                </span>

                            </label>

                            <button type="submit">
                                REGISTER
                            </button>

                            <div className="login-link">

                                Already have an account?

                                <span
                                    onClick={() => navigate("/login")}
                                >
                                    Login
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

export default Register;
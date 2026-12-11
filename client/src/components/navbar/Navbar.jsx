import { Link } from "react-router-dom";
import { FaTrain, FaBars, FaTimes, FaUserCircle } from "react-icons/fa";
import { useState } from "react";
import "../../styles/Navbar.css";

function Navbar() {
    const [open, setOpen] = useState(false);

    const closeMenu = () => {
        setOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="logo">
                <FaTrain className="logo-icon" />
                <h2>INDIAN Railways</h2>
            </div>

            <div
                className="menu-icon"
                onClick={() => setOpen(!open)}
            >
                {open ? <FaTimes /> : <FaBars />}
            </div>

            <ul className={open ? "nav-links active" : "nav-links"}>
                <li>
                    <a
                        href="#home"
                        onClick={closeMenu}
                    >
                        Home
                    </a>
                </li>

                <li>
                    <Link
                        to="/search-train"
                        onClick={closeMenu}
                    >
                        Search Train
                    </Link>
                </li>

                <li>
                    <a
                        href="#about"
                        onClick={closeMenu}
                    >
                        About
                    </a>
                </li>

                <li>
                    <a
                        href="#contact"
                        onClick={closeMenu}
                    >
                        Contact
                    </a>
                </li>

                <li>
                    <Link
                        to="/user-dashboard"
                        onClick={closeMenu}
                        className="profile-link"
                    >
                        <FaUserCircle />
                        Profile
                    </Link>
                </li>
            </ul>

            <div className="nav-buttons">
                <Link to="/login">
                    <button className="login-btn">
                        Login
                    </button>
                </Link>

                <Link to="/register">
                    <button className="register-btn">
                        Register
                    </button>
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
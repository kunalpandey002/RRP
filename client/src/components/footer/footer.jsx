import "../../styles/Footer.css";
import {
FaFacebookF,
FaTwitter,
FaInstagram,
FaLinkedinIn,
FaYoutube
} from "react-icons/fa";

function Footer() {

return (

<footer className="footer">

<div className="footer-container">

<div className="footer-section">

<h2 className="footer-logo">
🚄Xero.2 Railway
</h2>

<p>
India's Smart Railway Reservation Platform.
Book train tickets quickly, securely and effortlessly with our AI-powered reservation system devloped by kunal pandey-XERO.2.
</p>

</div>

<div className="footer-section">

<h3>Quick Links</h3>

<ul>

<li>
<a href="/">Home</a>
</li>

<li>
<a href="/search-train">
Search Train
</a>
</li>

<li>
<a href="/register">
Register
</a>
</li>

<li>
<a href="/login">
Login
</a>
</li>

</ul>

</div>

<div className="footer-section">

<h3>Our Services</h3>

<ul>

<li>Train Search</li>

<li>Ticket Booking</li>

<li>Ticket Cancellation</li>

<li>My Bookings</li>

<li>Railway AI Assistant</li>

</ul>

</div>

<div className="footer-section">

<h3>Follow Us</h3>

<div className="social-icons">

<a href="#">
<FaFacebookF/>
</a>

<a href="#">
<FaTwitter/>
</a>

<a href="#">
<FaInstagram/>
</a>

<a href="#">
<FaLinkedinIn/>
</a>

<a href="#">
<FaYoutube/>
</a>

</div>

<p className="footer-contact">

📧 support@xerorailway.com |📧kunalpandit0620056b@gmail.com

<br/>

📞 +91 8115026277

</p>

</div>

</div>

<hr className="footer-line"/>

<div className="footer-bottom">

© 2026 Xero.2 Railway Railway Reservation System.
All Rights Reserved devloped by Kunal Pandey 0.22.

</div>

</footer>

);

}

export default Footer;
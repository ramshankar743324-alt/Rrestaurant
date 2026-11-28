
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* Restaurant Information */}
        <div className="footer-column footer-about">
          <Link to="/" className="footer-logo">
            Taste<span>House</span>
          </Link>

          <p>
            Delicious food, warm hospitality, and memorable
            dining experiences. Reserve your table and enjoy
            every moment with us.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              Instagram
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/book-table">Book a Table</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h3>Our Services</h3>

          <ul>
            <li><Link to="/book-table">Online Reservations</Link></li>
            <li><Link to="/menu">Food and Dining</Link></li>
            <li><Link to="/about">Customer Experience</Link></li>
            <li><Link to="/book-table">Special Requests</Link></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>

          <p>📍 Your Restaurant Address</p>
          <p>📞 +91 XXXXX XXXXX</p>
          <p>✉️ tastehouse@example.com</p>

          <h4>Opening Hours</h4>
          <p>Monday – Sunday</p>
          <p>11:00 AM – 10:00 PM</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} TasteHouse.
          All rights reserved.
        </p>

        <p>Made with ❤️ for food lovers.</p>
      </div>
    </footer>
  );
}

export default Footer;

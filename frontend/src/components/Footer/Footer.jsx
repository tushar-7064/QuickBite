import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Company */}
        <div className="footer-section">
          <h2 className="footer-logo">🍔 QuickBite</h2>

          <p>
            QuickBite delivery platform offering smart food
            recommendations, lightning-fast delivery, and a modern
            ordering experience.
          </p>

          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/restaurants">Restaurants</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/ai">AI Assistant</Link>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Services</h3>

          <a href="#">Food Delivery</a>
          <a href="#">Online Payment</a>
          <a href="#">Live Tracking</a>
          <a href="#">AI Recommendation</a>
          <a href="#">24/7 Support</a>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>

          <p>
            <FaMapMarkerAlt />
            pune, Maharashtra, India
          </p>

          <p>
            <FaPhoneAlt />
            +91 9359296996
          </p>

          <p>
            <FaEnvelope />
            support@quickbite.com
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {year} QuickBite Food Delivery Platform | Developed with ❤️ using React,
          Node.js
        </p>
      </div>
    </footer>
  );
};

export default Footer;
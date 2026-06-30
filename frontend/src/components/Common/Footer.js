import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import '../../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* 24/7 Service Banner */}
      <div className="service-banner">
        <div className="service-container">
          <div className="service-item">
            <FaClock className="service-icon" />
            <div>
              <h4>24/7 Available</h4>
              <p>Round the clock service</p>
            </div>
          </div>
          <div className="service-item">
            <FaPhone className="service-icon" />
            <div>
              <h4>Quick Response</h4>
              <p>Instant issue tracking</p>
            </div>
          </div>
          <div className="service-item">
            <FaMapMarkerAlt className="service-icon" />
            <div>
              <h4>City-Wide Coverage</h4>
              <p>All areas monitored</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-section">
            <h3>🏙️ Civic Sense</h3>
            <p>Making cities better through citizen engagement and AI-powered civic issue management.</p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link"><FaFacebook /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link"><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link"><FaInstagram /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link"><FaLinkedin /></a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/map">View Map</Link></li>
              <li><Link to="/travel-map">Travel Mode</Link></li>
              <li><Link to="/analytics">Analytics</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p><FaPhone /> +1 (555) 123-4567</p>
              <p><FaEnvelope /> support@civicsense.com</p>
              <p><FaMapMarkerAlt /> 123 City Hall, Downtown</p>
              <p><FaClock /> 24/7 Service Available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Civic Sense. All rights reserved.</p>
        <p className="developer-credit">Developed by Mohamed Asarudeen | Government Civic Management System</p>
      </div>
    </footer>
  );
};

export default Footer;

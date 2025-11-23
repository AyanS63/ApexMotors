import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="superbike-footer">
      <div className="footer-content">
        
        
        <div className="footer-brand">
          <Link to="/" className="footer-logo">APEX MOTORS</Link>
          <p className="copyright">
            &copy; {currentYear} APEX Motors Co.
            <br />
            All Rights Reserved. Performance is our passion.
          </p>
        </div>

        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/bikes">Full Collection</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact & Location</Link></li>
          </ul>
        </div>

        
        <div className="footer-links">
          <h3>Legal</h3>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/warranty">Warranty Info</Link></li>
          </ul>
        </div>

        
        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Email: <a href="mailto:info@superbikes.com">info@apexmotors.com</a></p>
          <p>Phone: <a href="tel:+15551234567">+1 (555) 123-4567</a></p>
          
          <div className="social-links">
            <a href="https://facebook.com" aria-label="Facebook">FB</a>
            <a href="https://instagram.com" aria-label="Instagram">IG</a>
            <a href="https://twitter.com" aria-label="Twitter/X">X</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer

import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToRoles = () => {
    const section = document.querySelector(".roles-container");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Column 1: Brand */}
        <div className="footer-col">
          <h2 className="footer-logo">NACOS</h2>
          <p className="footer-tagline">
            Towards Advanced Computing.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/" onClick={scrollToTop}>Home</Link></li>
            <li><button onClick={scrollToRoles}>About NACOS</button></li>
            <li><button onClick={scrollToRoles}>Executives</button></li>
            <li><button onClick={() => window.scrollTo(0, document.body.scrollHeight)}>Contact Us</button></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="footer-col">
          <h3>Contact Information</h3>
          <p>📍 Department of Computer Science</p>
          <p>📧 <a href="mailto:nacosacu@gmail.com">nacosacu@gmail.com</a></p>
          <p>📞 <a href="tel:+2349012353385">+234 901 235 3385</a></p>
        </div>

        {/* Column 4: Socials */}
        <div className="footer-col">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#" aria-label="TikTok">TikTok</a>
            <a href="#" aria-label="Instagram">Instagram</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 NACOS | Created by <span>Praise Bukolami Owolabi</span> (Gen. Sec. 24/25)</p>
      </div>
    </footer>
  );
};

export default Footer;
import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/nacos-logo.png";
import "../index.css";

const Navbar = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const scrollToRoles = () => {
    const section = document.querySelector(".roles-container");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="main-navbar">
      <div className="navbar-content">
        <div className="nav-brand" onClick={scrollToTop} style={{ cursor: 'pointer' }}>
          <img src={logo} alt="NACOS Logo" className="navbar-logo" />
          <h1 className="navbar-title">NACOS Executive Certificate Portal</h1>
        </div>

        <ul className="nav-links">
          <li><Link to="/" onClick={scrollToTop}>Home</Link></li>
          <li><button onClick={scrollToRoles}>About</button></li>
          <li><button onClick={scrollToRoles}>Executives</button></li>
          <li><button onClick={() => window.scrollTo(0, document.body.scrollHeight)}>Contact</button></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
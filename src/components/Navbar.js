import React from "react";
import logo from "../assets/nacos-logo.png";
import "../index.css";

const Navbar = () => (
  <nav className="main-navbar">
    <div className="navbar-content">
      <img src={logo} alt="NACOS Logo" className="navbar-logo" />
      <h1 className="navbar-title">NACOS Executive Certificate Portal</h1>
    </div>
  </nav>
);

export default Navbar;


import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <h2>Sahulat</h2>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">

        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/services">Services</NavLink>
        </li>

        <li>
          <NavLink to="/about">About Us</NavLink>
        </li>

      </ul>

      {/* Right Side Buttons */}
      <div className="nav-actions">

        <button className="language-btn">
          EN / اردو
        </button>

        <NavLink to="/login" className="login-btn">
          Login
        </NavLink>

        <NavLink to="/signup" className="signup-btn">
          Sign Up
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;

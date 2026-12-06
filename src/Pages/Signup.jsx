import React from "react";
import "./Auth.css";

function Signup() {
  return (
    <div className="signup-container">
      <div className="signup-card">

        <h1>Join Sahulat</h1>
        <p>Create your account and get started!</p>

        <form>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
          />

          <label>Select Account Type</label>
          <select>
            <option>Customer</option>
            <option>Service Provider</option>
          </select>

          <button type="submit">Create Account</button>
        </form>

        <p className="login-text">
          Already have an account? <a href="/login">Login</a>
        </p>

      </div>
    </div>
  );
}

export default Signup;
import React from "react";
import "./Auth.css";

function Login() {
  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Welcome Back!</h1>
        <p>Login to your Sahulat Account</p>

        <form>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
          />

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit">Login</button>

        </form>

        <p className="signup-text">
          Don't have an account?
          <a href="/signup"> Sign Up</a>
        </p>

      </div>

    </div>
  );
}

export default Login;
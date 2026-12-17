
import React from "react";

import { Link } from "react-router-dom";
function Login() {
  return (
    <div className="login-page">

      <div className="login-container">

        <div className="login-left">
          <h1>Welcome Back!</h1>
          <p>
            Continue your academic journey with UniquePlus.
            Login to access your student dashboard.
          </p>
        </div>

        <div className="login-right">

          <h2>Student Login</h2>
          <p className="login-subtitle">
            Please enter your details to login.
          </p>

          <form>

            <div className="login-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="login-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="login-options">
              <label>
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="/forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="login-button">
              Login
            </button>

          </form>

          <p className="signup-text">
            Don't have an account?
            <Link to="/Register">Register</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;

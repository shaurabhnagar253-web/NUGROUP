
import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login UI ready! Backend authentication is not connected yet.");
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-logo">
          <img src="/NUGroup.png" alt="NU GROUP" />
          <h2>NU GROUP</h2>
        </div>

        <h1>Welcome Back!</h1>
        <p className="login-subtitle">
          Please login to your account
        </p>

        <form onSubmit={handleLogin}>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            
            <div className="password-box">
                <label>Password</label>
              <input type={showPassword ? "text" : "password"}  placeholder="Enter your password"required/>

              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot">Forgot Password?</a>
          </div>

          <button type="submit" className="login-submit">Login </button>

        </form>

        <p className="login-footer">
          Don't have an account? <a href="#register">Sign Up</a>
        </p>

      </div>

    </div>
  );
}

export default Login;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import navigation hook
import "./log.css";

export default function Login() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const navigate = useNavigate(); // ✅ Initialize navigation

  const togglePassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Add authentication logic here if needed (e.g., check credentials)
    
    // ✅ Redirect to dashboard page
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <div className="form-box">
        <div className="form-content">
          <h2>Sign in</h2>
          <p className="subtitle">Sign in to continue.</p>

          <form id="loginForm" onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Email" required />

            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                type={passwordVisible ? "text" : "password"}
                id="password"
                placeholder="Password"
                required
              />
              <span
                id="togglePassword"
                className="eye-icon"
                onClick={togglePassword}
                style={{ cursor: "pointer" }}
              >
                {passwordVisible ? "🙈" : "👁️"}
              </span>
            </div>

            <button type="submit">Submit</button>
          </form>

          <p className="login-text">
            Don’t have an account?{" "}
            <a href="/signup">Sign up</a>
          </p>
        </div>

        <div className="image-side">
          <img
            src="https://s.marketwatch.com/public/resources/images/MW-HI111_tutor__ZH_20190423134312.jpg"
            alt="Study together"
          />
          <div className="overlay-text">
            <div className="highlight">Let's study together.</div>
            <p>
              We can help you with your studies.
              <br />
              Learn with a partner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import Swal from "sweetalert2";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Login.css";

const Login = ({ togglePage, onLogin, goToForgot }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please enter a valid Gmail address (example@gmail.com).",
      });
      return;
    }

    try {
      // ✅ Backend JSON Login API Call
      const response = await fetch(
        "http://localhost:8080/api/auth/login-json",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      // ⭐ IMPORTANT: Read JSON instead of text
      const result = await response.json();

      // ✅ Check login success
      if (response.ok && result.message === "Login successful") {

        // ⭐ Store ACTUAL userId & name from backend
        localStorage.setItem("userId", result.userId);
        localStorage.setItem("userName", result.userName);
        localStorage.setItem("userEmail", email);


        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: "Welcome back to BudgetWise!",
        }).then(() => onLogin(result.userName)); // Navigate to dashboard

      } else {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: result,
        });
      }

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Backend server is not running or unreachable",
      });
    }
  };

  return (
    <div className="login-page-container">
      {/* Header */}
      <Header />

      {/* Login Form */}
      <div className="auth-container">
        <h2>Login to BudgetWise</h2>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="text"
              placeholder="Enter email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              required
              minLength={8}
              pattern="^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$"
              title="Minimum 8 characters with letters, numbers, and symbols"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <p className="toggle-text">
            <span className="toggle-link" onClick={goToForgot}>
              Forgot Password?
            </span>
          </p>

          <button type="submit">Login</button>
        </form>

        <p className="toggle-text">
          Don't have an account?{" "}
          <span onClick={togglePage} className="toggle-link">
            Sign Up
          </span>
        </p>
      </div>

      {/* Footer */}
      <Footer className="login-footer" />
    </div>
  );
};

export default Login;

import React, { useState } from "react";
import Swal from "sweetalert2";
import Header from "../components/Header";
import Footer from "../components/Footer";
import API from "../services/api";
import "./Signup.css";

const Signup = ({ togglePage }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please enter a valid Gmail address",
      });
      return;
    }

    try {
      // STEP 1 → SEND OTP
      if (!otpSent) {
        await API.post(`/otp/send?email=${email}`);
        setOtpSent(true);

        Swal.fire({
          icon: "success",
          title: "OTP Sent",
          text: "Check your email for OTP",
        });
        return;
      }

      // STEP 2 → VERIFY OTP
      const res = await API.post(`/otp/verify?email=${email}&otp=${otp}`);

      if (res.data.includes("successfully")) {

        // ⭐ STEP 3 → CREATE USER IN DATABASE
        const signupRes = await API.post("/auth/signup", {
          name,
          email,
          password
        });

        if (signupRes.data.includes("successfully")) {
          Swal.fire({
            icon: "success",
            title: "Signup Successful",
            text: "Account created. You can now login.",
          }).then(() => togglePage());

          setName("");
          setEmail("");
          setPassword("");
          setConfirm("");
          setOtp("");
          setOtpSent(false);
        } else {
          Swal.fire("Error", signupRes.data, "error");
        }

      } else {
        Swal.fire({
          icon: "error",
          title: "Invalid OTP",
          text: "Please try again",
        });
      }

    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong",
      });
    }
  };

  return (
    <div className="signup-page-container">
      <Header />

      <div className="auth-container">
        <h2>Create your BudgetWise Account</h2>

        <form onSubmit={handleSignup} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              required
              pattern="^[A-Za-z ]+$"
              title="Only letters and spaces are allowed"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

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

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirm}
              required
              onChange={(e) => {
                setConfirm(e.target.value);
                e.target.setCustomValidity(
                  e.target.value !== password ? "Passwords do not match" : ""
                );
              }}
            />
          </div>

          {otpSent && (
            <div className="form-group">
              <label>OTP</label>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                required
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
          )}

          <button type="submit">
            {otpSent ? "Verify OTP & Sign Up" : "Send OTP"}
          </button>
        </form>

        <p className="toggle-text">
          Already have an account?{" "}
          <span onClick={togglePage} className="toggle-link">
            Login
          </span>
        </p>
      </div>

      <Footer />
    </div>
  );
};

export default Signup;

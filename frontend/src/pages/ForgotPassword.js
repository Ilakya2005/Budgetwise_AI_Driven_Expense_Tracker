import React, { useState } from "react";
import Swal from "sweetalert2";
import Header from "../components/Header";
import Footer from "../components/Footer";
import API from "../services/api";
import "./ForgotPassword.css";

const ForgotPassword = ({ goToLogin }) => {

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  // ================= STEP 1 SEND OTP =================
  const handleSendOtp = async (e) => {
    e.preventDefault();

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!gmailRegex.test(email)) {
      Swal.fire("Invalid Email", "Enter registered Gmail", "error");
      return;
    }

    try {

      const res = await API.post(`/forgot/send?email=${email}`);
      const text = res.data;

      if (text.includes("OTP sent")) {
        Swal.fire("Success", "OTP sent to your email", "success");
        setStep(2);
      } else {
        Swal.fire("Error", text, "error");
      }

    } catch (error) {
      Swal.fire("Server Error", "Backend not running", "error");
    }
  };

  // ================= STEP 2 VERIFY OTP =================
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post(`/forgot/verify?email=${email}&otp=${otp}`);
      const text = res.data;

      if (text.includes("verified")) {
        Swal.fire("OTP Verified", "", "success");
        setStep(3);
      } else {
        Swal.fire("Invalid OTP", text, "error");
      }

    } catch (error) {
      Swal.fire("Server Error", "Backend not running", "error");
    }
  };

  // ================= STEP 3 RESET PASSWORD =================
  const handleChangePassword = async (e) => {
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

      const res = await API.post(`/forgot/reset?email=${email}&password=${password}`);
      const text = res.data;

      if (text.includes("updated")) {
        Swal.fire("Password Updated", "Login with new password", "success")
          .then(() => goToLogin());
      } else {
        Swal.fire("Error", text, "error");
      }

    } catch (error) {
      Swal.fire("Server Error", "Backend not running", "error");
    }
  };

  return (
    <div className="login-page-container">

      <Header />

      <div className="auth-container">
        <h2>Forgot Password</h2>

        {/* STEP 1 EMAIL */}
        {step === 1 && (
          <form className="auth-form" onSubmit={handleSendOtp}>
            <div className="form-group">
              <label>Registered Email</label>
              <input
                type="text"
                placeholder="Enter registered email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit">Send OTP</button>
          </form>
        )}

        {/* STEP 2 OTP */}
        {step === 2 && (
          <form className="auth-form" onSubmit={handleVerifyOtp}>
            <div className="form-group">
              <label>Enter OTP</label>
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>

            <button type="submit">Verify OTP</button>
          </form>
        )}

        {/* STEP 3 RESET PASSWORD */}
        {step === 3 && (
          <form className="auth-form" onSubmit={handleChangePassword}>

            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                required
                minLength={8}
                pattern="^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$"
                title="Minimum 8 characters with letters, numbers, and symbols"
                value={password}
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

            <button type="submit">Change Password</button>
          </form>
        )}

        <p className="toggle-text">
          Back to{" "}
          <span className="toggle-link" onClick={goToLogin}>
            Login
          </span>
        </p>
      </div>

      <Footer className="login-footer" />

    </div>
  );
};

export default ForgotPassword;

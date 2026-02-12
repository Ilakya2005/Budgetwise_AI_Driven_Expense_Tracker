import React from "react";
import "./Landing.css";
import Header from "../components/Header"; 
import Footer from "../components/Footer"; 

const Landing = ({ goToLogin }) => {
  return (
    
    <div className="landing-container">
      {}
      <nav className="navbar">
        <div className="logo">BudgetWise AI</div>
        <button className="login-btn" onClick={goToLogin}>
          Login / Signup
        </button>
      </nav>

      {}
      <Header onLogin={goToLogin} />

      {}
      <div className="hero">
        <h1>AI-Driven Expense Tracker & Budget Advisor</h1>
        <p>
          Track expenses, analyze spending patterns, and get smart AI-powered
          budget recommendations — all in one place.
        </p>
        <button className="cta-btn" onClick={goToLogin}>
          Get Started
        </button>
      </div>

      {}
      <Footer />
    </div>
  );
};

export default Landing;

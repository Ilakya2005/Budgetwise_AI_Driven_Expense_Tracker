import React from "react";
import "./Footer.css";
const Footer = ({ className }) => {
  return (
    <footer className={`footer ${className ? className : ""}`}>
      <p>© 2026 BudgetWise AI. All rights reserved.</p>
    </footer>
  );
};


export default Footer;

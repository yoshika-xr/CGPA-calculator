import React from "react";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">EduCalc — GPA &amp; CGPA Calculator</div>
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} EduCalc. Accurate academic tracking across every semester.
          </p>
        </div>

        <div className="footer-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/gpa">GPA Calculator</NavLink>
          <NavLink to="/cgpa">CGPA Calculator</NavLink>
          <NavLink to="/score">Score</NavLink>
          <NavLink to="/history">History</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

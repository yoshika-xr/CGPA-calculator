import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/gpa", label: "GPA Calculator" },
  { to: "/cgpa", label: "CGPA Calculator" },
  { to: "/score", label: "Score" },
  { to: "/history", label: "History" },
  { to: "/about", label: "About" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="app-header">
      <div className="header-inner">
        <NavLink to="/" className="brand-link" onClick={closeMenu}>
          <svg width="42" height="42" viewBox="0 0 100 100" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="rgba(221, 174, 173, 0.35)"
              stroke="rgb(113, 59, 75)"
              strokeWidth="4"
            />
            <path
              d="M68 25 A30 30 0 1 0 68 75"
              fill="none"
              stroke="rgb(113, 59, 75)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <line
              x1="33"
              y1="43"
              x2="66"
              y2="43"
              stroke="rgb(166, 95, 112)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <line
              x1="33"
              y1="57"
              x2="66"
              y2="57"
              stroke="rgb(166, 95, 112)"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <h1 className="brand-title">EduCalc</h1>
            <span className="brand-subtitle">GPA &amp; CGPA Suite</span>
          </div>
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `nav-item-link ${isActive ? "active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;

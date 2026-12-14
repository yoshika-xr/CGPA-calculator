import React from "react";
import { Link } from "react-router-dom";
import sideImage from "../assets/sideimg.jpg";
import { useHistory } from "../context/HistoryContext";

function Home() {
  const { dashboardStats, history } = useHistory();

  return (
    <div>
      {/* Welcome Hero */}
      <section className="hero-section">
        <div>
          <div className="page-eyebrow">
            <i className="bi bi-mortarboard"></i> Academic Performance Companion
          </div>
          <h2 className="hero-title">
            Fast. Simple. Accurate. <span>Calculate GPA &amp; CGPA</span> in Seconds.
          </h2>
          <p className="hero-desc">
            EduCalc helps you calculate semester GPAs, combine up to 8 semesters into a weighted CGPA, visualize progress on your Score Dashboard, and keep a persistent academic history.
          </p>

          <div className="hero-actions">
            <Link to="/gpa" className="btn-primary-theme">
              <i className="bi bi-calculator"></i> Open GPA Calculator
            </Link>
            <Link to="/cgpa" className="btn-secondary-theme">
              <i className="bi bi-layers"></i> Calculate CGPA
            </Link>
            <Link to="/score" className="btn-secondary-theme">
              <i className="bi bi-bar-chart-line"></i> Score Dashboard
            </Link>
          </div>
        </div>

        <div className="hero-image-wrap">
          <img
            src={sideImage}
            alt="Students calculating grades with EduCalc"
            className="hero-image"
          />
        </div>
      </section>

      {/* Live Snapshot */}
      <section style={{ marginBottom: "1.75rem" }}>
        <div className="cards-grid-4">
          <div className="stat-card">
            <span className="stat-icon-wrap">
              <i className="bi bi-award"></i>
            </span>
            <span className="stat-label">Current CGPA</span>
            <span className="stat-value">
              {dashboardStats.currentCgpa > 0
                ? dashboardStats.currentCgpa.toFixed(2)
                : "0.00"}
            </span>
            <span className="stat-sub">{dashboardStats.standing.label}</span>
          </div>

          <div className="stat-card">
            <span className="stat-icon-wrap">
              <i className="bi bi-journal-check"></i>
            </span>
            <span className="stat-label">Semesters Tracked</span>
            <span className="stat-value">{dashboardStats.totalSemesters}</span>
            <span className="stat-sub">Out of 8 semesters</span>
          </div>

          <div className="stat-card">
            <span className="stat-icon-wrap">
              <i className="bi bi-bookmark-star"></i>
            </span>
            <span className="stat-label">Total Credits</span>
            <span className="stat-value">{dashboardStats.totalCredits}</span>
            <span className="stat-sub">Earned credits recorded</span>
          </div>

          <div className="stat-card">
            <span className="stat-icon-wrap">
              <i className="bi bi-clock-history"></i>
            </span>
            <span className="stat-label">Saved Records</span>
            <span className="stat-value">{history.length}</span>
            <span className="stat-sub">GPA &amp; CGPA calculations</span>
          </div>
        </div>
      </section>

      {/* Feature Directory */}
      <section className="cards-grid-3">
        <div className="theme-card theme-card-interactive">
          <span className="stat-icon-wrap">
            <i className="bi bi-calculator-fill"></i>
          </span>
          <h3 className="serif-heading" style={{ fontSize: "1.25rem" }}>
            Semester GPA Calculator
          </h3>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.93rem" }}>
            Add or remove subjects dynamically with Subject Name, Subject Code, Grade, and Credits for instant GPA results.
          </p>
          <Link to="/gpa" className="btn-secondary-theme">
            Launch GPA Tool <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

        <div className="theme-card theme-card-interactive">
          <span className="stat-icon-wrap">
            <i className="bi bi-layers-fill"></i>
          </span>
          <h3 className="serif-heading" style={{ fontSize: "1.25rem" }}>
            Weighted CGPA Calculator
          </h3>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.93rem" }}>
            Enter GPAs and credit loads across Semesters 1 to 8 or import saved history to compute your exact weighted CGPA.
          </p>
          <Link to="/cgpa" className="btn-secondary-theme">
            Launch CGPA Tool <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

        <div className="theme-card theme-card-interactive">
          <span className="stat-icon-wrap">
            <i className="bi bi-graph-up-arrow"></i>
          </span>
          <h3 className="serif-heading" style={{ fontSize: "1.25rem" }}>
            Score Dashboard &amp; History
          </h3>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.93rem" }}>
            Compare semester trends visually, review highest and lowest GPAs, and inspect or manage every saved calculation.
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <Link to="/score" className="btn-secondary-theme">
              Score
            </Link>
            <Link to="/history" className="btn-secondary-theme">
              History
            </Link>
            <Link to="/about" className="btn-secondary-theme">
              About
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

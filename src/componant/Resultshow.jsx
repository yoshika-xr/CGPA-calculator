import React from "react";
import Percenatge from "./percenatge";
import { getAcademicStanding } from "../utils/gradeUtils";

function Resultshow({
  score = "0.00",
  label = "GPA",
  semester = "",
  totalCredits = 0,
  totalPoints = 0,
  subjectCount = 0,
}) {
  const numericScore = Number(score) || 0;
  const standing = getAcademicStanding(numericScore);

  return (
    <div className="score-highlight-card">
      <div className="badge-pill" style={{ backgroundColor: "rgba(247, 238, 229, 0.2)", color: "rgb(247, 238, 229)", marginBottom: "0.75rem" }}>
        <i className="bi bi-award"></i>
        {semester || "Live Preview"}
      </div>

      <h3 className="serif-heading" style={{ fontSize: "1.35rem", marginBottom: "1rem" }}>
        {label} Score Summary
      </h3>

      <Percenatge gpa={numericScore} label={label} dark size={175} />

      <div style={{ marginTop: "1rem" }}>
        <span
          className="badge-pill"
          style={{
            backgroundColor: "rgb(247, 238, 229)",
            color: "rgb(113, 59, 75)",
          }}
        >
          {standing.label}
        </span>
        <p style={{ fontSize: "0.86rem", margin: "0.5rem 0 0", opacity: 0.9 }}>
          {standing.description}
        </p>
      </div>

      <div className="score-meta-grid">
        <div className="score-meta-box">
          <span className="score-meta-label">Total Credits</span>
          <span className="score-meta-value">{totalCredits}</span>
        </div>
        <div className="score-meta-box">
          <span className="score-meta-label">Grade Points</span>
          <span className="score-meta-value">{totalPoints}</span>
        </div>
        <div className="score-meta-box" style={{ gridColumn: "span 2" }}>
          <span className="score-meta-label">Valid Subjects Included</span>
          <span className="score-meta-value">{subjectCount}</span>
        </div>
      </div>
    </div>
  );
}

export default Resultshow;

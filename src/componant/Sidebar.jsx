import React from "react";
import Resultshow from "./Resultshow";
import { GRADE_SCALE } from "../utils/gradeUtils";

function Sidebar({ gpaMetrics, semester }) {
  const metrics = gpaMetrics || {
    gpa: "0.00",
    totalCredits: 0,
    totalPoints: 0,
    validSubjectsCount: 0,
  };

  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <Resultshow
        score={metrics.gpa}
        label="GPA"
        semester={semester}
        totalCredits={metrics.totalCredits}
        totalPoints={metrics.totalPoints}
        subjectCount={metrics.validSubjectsCount}
      />

      <div className="theme-card">
        <h3 className="serif-heading" style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>
          <i className="bi bi-table me-2"></i>Grade Point Scale
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "0.45rem",
          }}
        >
          {GRADE_SCALE.map((item) => (
            <div
              key={item.grade}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.35rem 0.6rem",
                borderRadius: "8px",
                backgroundColor: "rgba(221, 174, 173, 0.22)",
                fontSize: "0.84rem",
                fontWeight: 600,
              }}
            >
              <span>{item.grade}</span>
              <span style={{ color: "var(--color-primary)" }}>{item.points} pts</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

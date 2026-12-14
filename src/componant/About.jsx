import React from "react";
import { Link } from "react-router-dom";
import Formula from "./Formula";
import { GRADE_SCALE } from "../utils/gradeUtils";

function About() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="page-eyebrow">
            <i className="bi bi-info-circle"></i> Guide &amp; Documentation
          </div>
          <h2 className="page-title">About EduCalc</h2>
          <p className="page-subtitle">
            A beginner-friendly guide to understanding GPA, CGPA, weighted credit formulas, and how EduCalc helps you track academic progress.
          </p>
        </div>

        <Link to="/gpa" className="btn-primary-theme">
          <i className="bi bi-calculator"></i> Try Calculator
        </Link>
      </div>

      {/* What is GPA & CGPA */}
      <section className="cards-grid-2">
        <div className="theme-card">
          <span className="stat-icon-wrap">
            <i className="bi bi-journal-text"></i>
          </span>
          <h3 className="serif-heading" style={{ fontSize: "1.35rem" }}>
            What is a GPA Calculator?
          </h3>
          <p style={{ color: "var(--color-text-muted)", marginBottom: 0 }}>
            <strong>GPA (Grade Point Average)</strong> represents your academic performance in a single semester. A GPA Calculator takes each subject&apos;s letter grade and credit hours, converts the grade to numerical points, and finds the credit-weighted average for that term—saving you from manual math mistakes.
          </p>
        </div>

        <div className="theme-card">
          <span className="stat-icon-wrap">
            <i className="bi bi-mortarboard"></i>
          </span>
          <h3 className="serif-heading" style={{ fontSize: "1.35rem" }}>
            What is CGPA?
          </h3>
          <p style={{ color: "var(--color-text-muted)", marginBottom: 0 }}>
            <strong>CGPA (Cumulative Grade Point Average)</strong> is your overall academic score across all completed semesters (from Semester 1 through Semester 8). Instead of simply averaging semester GPAs equally, CGPA weights each semester by its credit load to give an accurate cumulative standing.
          </p>
        </div>
      </section>

      {/* Difference Between GPA and CGPA */}
      <section className="theme-card">
        <h3 className="serif-heading" style={{ fontSize: "1.4rem", marginBottom: "0.9rem" }}>
          Difference Between GPA and CGPA
        </h3>
        <div className="theme-table-wrap">
          <table className="theme-table">
            <thead>
              <tr>
                <th>Aspect</th>
                <th>GPA (Grade Point Average)</th>
                <th>CGPA (Cumulative Grade Point Average)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Scope</strong></td>
                <td>Covers a single semester or term</td>
                <td>Covers all completed semesters combined</td>
              </tr>
              <tr>
                <td><strong>Inputs Used</strong></td>
                <td>Individual subject grades and subject credits</td>
                <td>Each semester&apos;s GPA and total semester credits</td>
              </tr>
              <tr>
                <td><strong>Purpose</strong></td>
                <td>Measures short-term performance in one semester</td>
                <td>Measures overall degree performance for transcripts &amp; placements</td>
              </tr>
              <tr>
                <td><strong>Update Frequency</strong></td>
                <td>Calculated once at the end of each semester</td>
                <td>Updated every time a new semester GPA is added</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Formulas & Worked Examples */}
      <Formula />

      {/* Grade and Credit System */}
      <section className="theme-card">
        <div className="cards-grid-2" style={{ alignItems: "start" }}>
          <div>
            <h3 className="serif-heading" style={{ fontSize: "1.4rem" }}>
              Understanding Grades &amp; Credits
            </h3>
            <p style={{ color: "var(--color-text-muted)" }}>
              <strong>Credits</strong> represent the academic weight or weekly workload of a subject. For example, a 4-credit core theory course impacts your GPA twice as much as a 2-credit lab course.
            </p>
            <p style={{ color: "var(--color-text-muted)", marginBottom: 0 }}>
              <strong>Grade Points</strong> map your earned letter grade to a 10-point numerical scale. Scoring higher grades in high-credit subjects creates the biggest positive boost to both your GPA and CGPA.
            </p>
          </div>

          <div className="theme-table-wrap">
            <table className="theme-table">
              <thead>
                <tr>
                  <th>Letter Grade</th>
                  <th>Grade Points</th>
                  <th>Performance Tier</th>
                </tr>
              </thead>
              <tbody>
                {GRADE_SCALE.map((item) => (
                  <tr key={item.grade}>
                    <td>
                      <span className="badge-pill badge-solid">{item.grade}</span>
                    </td>
                    <td>
                      <strong>{item.points}</strong>
                    </td>
                    <td>{item.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Purpose and Features */}
      <section className="theme-card">
        <h3 className="serif-heading" style={{ fontSize: "1.4rem", marginBottom: "0.75rem" }}>
          Purpose &amp; Key Features of EduCalc
        </h3>
        <p style={{ color: "var(--color-text-muted)" }}>
          EduCalc is built for college and university students who want one clean, reliable place to calculate semester GPAs, plan target CGPAs, and keep a permanent academic record.
        </p>
        <div className="cards-grid-3">
          <div style={{ padding: "0.85rem", borderRadius: "12px", backgroundColor: "var(--color-surface-muted)" }}>
            <strong>Dynamic GPA Builder</strong>
            <p style={{ margin: "0.3rem 0 0", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
              Add or remove subjects with subject codes, grades, and credits with real-time validation.
            </p>
          </div>
          <div style={{ padding: "0.85rem", borderRadius: "12px", backgroundColor: "var(--color-surface-muted)" }}>
            <strong>Weighted CGPA &amp; Score Charts</strong>
            <p style={{ margin: "0.3rem 0 0", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
              Combine Semesters 1–8 accurately and inspect charts, highest/lowest GPAs, and credit totals.
            </p>
          </div>
          <div style={{ padding: "0.85rem", borderRadius: "12px", backgroundColor: "var(--color-surface-muted)" }}>
            <strong>Persistent History</strong>
            <p style={{ margin: "0.3rem 0 0", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
              Every calculation is saved persistently so your records stay available across sessions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

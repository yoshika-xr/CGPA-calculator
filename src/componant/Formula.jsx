import React from "react";

function Formula() {
  return (
    <div className="cards-grid-2">
      {/* GPA Calculation Card */}
      <div className="theme-card">
        <div className="page-eyebrow">
          <i className="bi bi-1-circle"></i> Single Semester
        </div>
        <h3 className="serif-heading" style={{ fontSize: "1.4rem" }}>
          How to Calculate GPA
        </h3>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.94rem" }}>
          GPA (Grade Point Average) measures your performance for one semester by weighting each subject&apos;s grade point with its credit value.
        </p>

        <div className="formula-box">
          GPA = &Sigma; (Grade Point &times; Subject Credits) / &Sigma; Total Credits
        </div>

        <h4 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>Step-by-Step Steps</h4>
        <ol style={{ paddingLeft: "1.2rem", color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
          <li>Convert each subject&apos;s letter grade into its grade point (e.g., O = 10, A+ = 9, A = 8).</li>
          <li>Multiply each subject&apos;s grade point by its credits.</li>
          <li>Add all (Grade Point &times; Credit) values together.</li>
          <li>Divide that sum by the total credits for the semester.</li>
        </ol>

        <h4 style={{ fontSize: "1rem", marginTop: "1rem", marginBottom: "0.5rem" }}>
          Simple Example
        </h4>
        <div className="theme-table-wrap">
          <table className="theme-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Grade (Pts)</th>
                <th>Credits</th>
                <th>GP &times; Credits</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mathematics</td>
                <td>A+ (9)</td>
                <td>4</td>
                <td>36</td>
              </tr>
              <tr>
                <td>Java Programming</td>
                <td>A (8)</td>
                <td>3</td>
                <td>24</td>
              </tr>
              <tr>
                <td>Database Systems</td>
                <td>O (10)</td>
                <td>3</td>
                <td>30</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: "0.75rem", fontSize: "0.92rem", fontWeight: 600 }}>
          Total Points = 36 + 24 + 30 = 90 &nbsp;|&nbsp; Total Credits = 4 + 3 + 3 = 10
          <br />
          <span style={{ color: "var(--color-primary)" }}>GPA = 90 / 10 = 9.00</span>
        </p>
      </div>

      {/* CGPA Calculation Card */}
      <div className="theme-card">
        <div className="page-eyebrow">
          <i className="bi bi-2-circle"></i> Multi-Semester
        </div>
        <h3 className="serif-heading" style={{ fontSize: "1.4rem" }}>
          How to Calculate CGPA
        </h3>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.94rem" }}>
          CGPA (Cumulative Grade Point Average) combines multiple semesters using the weighted average method so heavier credit semesters count proportionally.
        </p>

        <div className="formula-box">
          CGPA = Total (GPA &times; Semester Credits) / Total Credits
        </div>

        <h4 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>Step-by-Step Steps</h4>
        <ol style={{ paddingLeft: "1.2rem", color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
          <li>Note each completed semester&apos;s GPA and total credits.</li>
          <li>Multiply each semester&apos;s GPA by that semester&apos;s total credits.</li>
          <li>Add all weighted semester scores together.</li>
          <li>Divide by the sum of credits earned across all semesters.</li>
        </ol>

        <h4 style={{ fontSize: "1rem", marginTop: "1rem", marginBottom: "0.5rem" }}>
          Simple Example
        </h4>
        <div className="theme-table-wrap">
          <table className="theme-table">
            <thead>
              <tr>
                <th>Semester</th>
                <th>GPA</th>
                <th>Credits</th>
                <th>GPA &times; Credits</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Semester 1</td>
                <td>8.50</td>
                <td>20</td>
                <td>170.00</td>
              </tr>
              <tr>
                <td>Semester 2</td>
                <td>9.00</td>
                <td>22</td>
                <td>198.00</td>
              </tr>
              <tr>
                <td>Semester 3</td>
                <td>8.80</td>
                <td>24</td>
                <td>211.20</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: "0.75rem", fontSize: "0.92rem", fontWeight: 600 }}>
          Total Weighted Points = 579.20 &nbsp;|&nbsp; Total Credits = 66
          <br />
          <span style={{ color: "var(--color-primary)" }}>
            CGPA = 579.20 / 66 = 8.78
          </span>
        </p>
      </div>
    </div>
  );
}

export default Formula;

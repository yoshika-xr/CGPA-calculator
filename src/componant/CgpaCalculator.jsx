import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Percenatge from "./percenatge";
import {
  SEMESTER_OPTIONS,
  calculateCgpaMetrics,
  getAcademicStanding,
} from "../utils/gradeUtils";
import { useHistory } from "../context/HistoryContext";

const createSemesterRow = (semesterName = "Semester 1", gpa = "", credits = "") => ({
  id: crypto.randomUUID(),
  semester: semesterName,
  gpa,
  credits,
});

function CgpaCalculator() {
  const [semesters, setSemesters] = useState([
    createSemesterRow("Semester 1"),
    createSemesterRow("Semester 2"),
  ]);
  const [showErrors, setShowErrors] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [saving, setSaving] = useState(false);

  const { addHistoryRecord, dashboardStats } = useHistory();

  const metrics = useMemo(() => calculateCgpaMetrics(semesters), [semesters]);
  const standing = getAcademicStanding(metrics.cgpaNumber);

  const usedSemesters = new Set(semesters.map((s) => s.semester));

  const addSemester = () => {
    if (semesters.length >= SEMESTER_OPTIONS.length) return;
    const nextAvailable =
      SEMESTER_OPTIONS.find((opt) => !usedSemesters.has(opt)) ||
      `Semester ${semesters.length + 1}`;
    setSemesters((prev) => [...prev, createSemesterRow(nextAvailable)]);
    setStatusMessage(null);
  };

  const removeSemester = (id) => {
    if (semesters.length <= 1) return;
    setSemesters((prev) => prev.filter((item) => item.id !== id));
    setStatusMessage(null);
  };

  const handleFieldChange = (id, field, value) => {
    setSemesters((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
    setStatusMessage(null);
  };

  const handleImportFromHistory = () => {
    const savedSemesters = dashboardStats.semesterBreakdown;
    if (!savedSemesters || savedSemesters.length === 0) {
      setStatusMessage({
        type: "error",
        text: "No saved semester GPA records found yet. Calculate a semester GPA first or enter values manually.",
      });
      return;
    }

    setSemesters(
      savedSemesters.slice(0, 8).map((item) =>
        createSemesterRow(item.semester, String(item.gpa), String(item.credits))
      )
    );
    setShowErrors(false);
    setStatusMessage({
      type: "success",
      text: `Loaded ${savedSemesters.length} semester record(s) from your saved history.`,
    });
  };

  const handleReset = () => {
    setSemesters([
      createSemesterRow("Semester 1"),
      createSemesterRow("Semester 2"),
    ]);
    setShowErrors(false);
    setStatusMessage(null);
  };

  const handleSaveCgpa = async () => {
    setShowErrors(true);
    setStatusMessage(null);

    if (metrics.hasBlockingErrors || metrics.validSemestersCount === 0 || metrics.totalCredits <= 0) {
      setStatusMessage({
        type: "error",
        text: "Please enter valid GPAs (0–10) and Credits (> 0) for each semester without duplicates.",
      });
      return;
    }

    setSaving(true);
    try {
      const cleanSemesters = semesters
        .filter((s) => s.semester && s.gpa !== "" && Number(s.credits) > 0)
        .map((s) => ({
          semester: s.semester,
          gpa: Number(Number(s.gpa).toFixed(2)),
          credits: Number(Number(s.credits).toFixed(2)),
          weightedPoints: Number((Number(s.gpa) * Number(s.credits)).toFixed(2)),
        }));

      const label =
        cleanSemesters.length === 1
          ? cleanSemesters[0].semester
          : `${cleanSemesters[0].semester} – ${cleanSemesters[cleanSemesters.length - 1].semester}`;

      await addHistoryRecord({
        type: "CGPA",
        semesterName: `${label} (${cleanSemesters.length} Sem)`,
        gpa: cleanSemesters[cleanSemesters.length - 1]?.gpa ?? null,
        cgpa: metrics.cgpaNumber,
        totalCredits: metrics.totalCredits,
        semesters: cleanSemesters,
      });

      setStatusMessage({
        type: "success",
        text: `Overall CGPA (${metrics.cgpa}) across ${cleanSemesters.length} semester(s) saved to History!`,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">
            <i className="bi bi-layers"></i> Cumulative Grade Point Average
          </div>
          <h2 className="page-title">CGPA Calculator</h2>
          <p className="page-subtitle">
            Combine up to 8 semesters using the credit-weighted formula: CGPA = Total (GPA &times; Semester Credits) / Total Credits.
          </p>
        </div>

        <button
          type="button"
          className="btn-secondary-theme"
          onClick={handleImportFromHistory}
        >
          <i className="bi bi-cloud-download"></i> Import from Saved History
        </button>
      </div>

      <div className="two-col-layout">
        {/* Left: Semester Inputs */}
        <div className="theme-card">
          <div className="calculator-bar">
            <div>
              <h3 className="serif-heading" style={{ margin: 0, fontSize: "1.35rem" }}>
                Semester Entries ({semesters.length} / 8)
              </h3>
              <span style={{ fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
                Select each semester and enter its earned GPA and total credits.
              </span>
            </div>
            <span className="badge-pill">Weighted Average</span>
          </div>

          <div className="subject-rows-list">
            {semesters.map((sem, idx) => {
              const rowErr = showErrors ? metrics.rowErrors[sem.id] || {} : {};
              return (
                <div className="semester-row-card" key={sem.id}>
                  <div className="field-group">
                    <label className="field-label" htmlFor={`cgpa-sem-${sem.id}`}>
                      Semester {idx + 1}
                    </label>
                    <select
                      id={`cgpa-sem-${sem.id}`}
                      className={`theme-select ${rowErr.semester ? "input-error" : ""}`}
                      value={sem.semester}
                      onChange={(e) => handleFieldChange(sem.id, "semester", e.target.value)}
                    >
                      <option value="">Select semester</option>
                      {SEMESTER_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {rowErr.semester && <span className="error-text">{rowErr.semester}</span>}
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor={`cgpa-gpa-${sem.id}`}>
                      Semester GPA (0 - 10)
                    </label>
                    <input
                      id={`cgpa-gpa-${sem.id}`}
                      type="number"
                      min="0"
                      max="10"
                      step="0.01"
                      className={`theme-input ${rowErr.gpa ? "input-error" : ""}`}
                      placeholder="e.g. 8.75"
                      value={sem.gpa}
                      onChange={(e) => handleFieldChange(sem.id, "gpa", e.target.value)}
                    />
                    {rowErr.gpa && <span className="error-text">{rowErr.gpa}</span>}
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor={`cgpa-credits-${sem.id}`}>
                      Total Credits
                    </label>
                    <input
                      id={`cgpa-credits-${sem.id}`}
                      type="number"
                      min="1"
                      max="100"
                      step="0.5"
                      className={`theme-input ${rowErr.credits ? "input-error" : ""}`}
                      placeholder="e.g. 22"
                      value={sem.credits}
                      onChange={(e) => handleFieldChange(sem.id, "credits", e.target.value)}
                    />
                    {rowErr.credits && <span className="error-text">{rowErr.credits}</span>}
                  </div>

                  <button
                    type="button"
                    className="remove-row-btn"
                    onClick={() => removeSemester(sem.id)}
                    disabled={semesters.length <= 1}
                    title="Remove semester"
                    aria-label={`Remove semester row ${idx + 1}`}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>
              );
            })}
          </div>

          {statusMessage && (
            <div
              className={`theme-alert ${statusMessage.type === "success" ? "alert-strong" : ""}`}
              style={{ marginBottom: "1rem" }}
              role="status"
            >
              <i
                className={`bi ${
                  statusMessage.type === "success"
                    ? "bi-check-circle-fill"
                    : "bi-exclamation-triangle-fill"
                }`}
              ></i>
              <span>{statusMessage.text}</span>
            </div>
          )}

          <div className="calculator-actions">
            <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn-secondary-theme"
                onClick={addSemester}
                disabled={semesters.length >= SEMESTER_OPTIONS.length}
              >
                <i className="bi bi-plus-circle"></i> Add Semester
              </button>
              <button type="button" className="btn-secondary-theme" onClick={handleReset}>
                <i className="bi bi-arrow-counterclockwise"></i> Reset
              </button>
            </div>

            <button
              type="button"
              className="btn-primary-theme"
              onClick={handleSaveCgpa}
              disabled={saving}
            >
              <i className="bi bi-bookmark-check"></i>
              {saving ? "Saving..." : "Calculate & Save CGPA"}
            </button>
          </div>
        </div>

        {/* Right: Prominent Overall CGPA Score Card & Semester Breakdown */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div className="score-highlight-card">
            <div
              className="badge-pill"
              style={{
                backgroundColor: "rgba(247, 238, 229, 0.2)",
                color: "rgb(247, 238, 229)",
                marginBottom: "0.75rem",
              }}
            >
              <i className="bi bi-stars"></i> Overall Result
            </div>

            <h3 className="serif-heading" style={{ fontSize: "1.45rem", marginBottom: "1rem" }}>
              Cumulative CGPA
            </h3>

            <Percenatge gpa={metrics.cgpaNumber} label="CGPA" dark size={185} />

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
              <p style={{ fontSize: "0.86rem", margin: "0.5rem 0 0", opacity: 0.92 }}>
                {standing.description}
              </p>
            </div>

            <div className="score-meta-grid">
              <div className="score-meta-box">
                <span className="score-meta-label">Total Credits</span>
                <span className="score-meta-value">{metrics.totalCredits}</span>
              </div>
              <div className="score-meta-box">
                <span className="score-meta-label">Weighted Sum</span>
                <span className="score-meta-value">{metrics.totalWeightedPoints}</span>
              </div>
              <div className="score-meta-box">
                <span className="score-meta-label">Semesters</span>
                <span className="score-meta-value">{metrics.validSemestersCount}</span>
              </div>
              <div className="score-meta-box">
                <span className="score-meta-label">Highest GPA</span>
                <span className="score-meta-value">
                  {metrics.highestGpa ? metrics.highestGpa.gpa.toFixed(2) : "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="theme-card">
            <h3 className="serif-heading" style={{ fontSize: "1.15rem", marginBottom: "0.75rem" }}>
              Semester-wise Summary
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {semesters.map((sem) => {
                const gpaVal = Number(sem.gpa);
                const credVal = Number(sem.credits);
                const valid =
                  sem.semester &&
                  sem.gpa !== "" &&
                  Number.isFinite(gpaVal) &&
                  gpaVal >= 0 &&
                  gpaVal <= 10 &&
                  Number.isFinite(credVal) &&
                  credVal > 0;

                return (
                  <div
                    key={sem.id}
                    style={{
                      padding: "0.65rem 0.8rem",
                      borderRadius: "10px",
                      backgroundColor: "rgba(221, 174, 173, 0.2)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "0.35rem",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                      }}
                    >
                      <span>{sem.semester || "Unassigned"}</span>
                      <span style={{ color: "var(--color-primary)" }}>
                        {valid ? `${gpaVal.toFixed(2)} GPA • ${credVal} cr` : "Pending"}
                      </span>
                    </div>
                    <div className="progress-track" style={{ height: "8px" }}>
                      <div
                        className="progress-fill"
                        style={{ width: valid ? `${Math.min(100, gpaVal * 10)}%` : "0%" }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: "1rem", display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
              <Link to="/score" className="btn-secondary-theme" style={{ flex: 1 }}>
                <i className="bi bi-graph-up"></i> Score Dashboard
              </Link>
              <Link to="/history" className="btn-secondary-theme" style={{ flex: 1 }}>
                <i className="bi bi-clock-history"></i> History
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CgpaCalculator;

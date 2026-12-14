import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Calculation from "./Calculation";
import Popup from "./Popup";
import { calculateGpaMetrics } from "../utils/gradeUtils";
import { useHistory } from "../context/HistoryContext";

const newSubject = () => ({
  id: crypto.randomUUID(),
  name: "",
  code: "",
  grade: "",
  credit: "",
});

function Content({ semester, setSemester, onMetricsChange }) {
  const [subjects, setSubjects] = useState([newSubject(), newSubject(), newSubject()]);
  const [showErrors, setShowErrors] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [savedResult, setSavedResult] = useState(null);
  const [saving, setSaving] = useState(false);

  const { addHistoryRecord } = useHistory();

  const metrics = useMemo(() => calculateGpaMetrics(subjects), [subjects]);

  useEffect(() => {
    if (onMetricsChange) {
      onMetricsChange(metrics);
    }
  }, [metrics, onMetricsChange]);

  const addForm = () => {
    setSubjects((prev) => [...prev, newSubject()]);
    setStatusMessage(null);
  };

  const removeForm = (id) => {
    if (subjects.length <= 1) return;
    setSubjects((prev) => prev.filter((sub) => sub.id !== id));
    setStatusMessage(null);
  };

  const handleChange = (id, field, value) => {
    setSubjects((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, [field]: value } : sub))
    );
    setStatusMessage(null);
  };

  const handleReset = () => {
    setSubjects([newSubject(), newSubject(), newSubject()]);
    setShowErrors(false);
    setStatusMessage(null);
    setSavedResult(null);
  };

  const sendData = async (gpa) => {
    try {
      await fetch("/calculate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ subjects, gpa, semester }),
      });
    } catch {
      // Optional legacy server notification
    }
  };

  const handleCalculate = async () => {
    setShowErrors(true);
    setStatusMessage(null);

    if (!semester) {
      setStatusMessage({
        type: "error",
        text: "Please select a semester before calculating and saving GPA.",
      });
      return;
    }

    if (metrics.hasBlockingErrors || metrics.validSubjectsCount === 0 || metrics.totalCredits <= 0) {
      setStatusMessage({
        type: "error",
        text:
          metrics.validSubjectsCount === 0
            ? "Please enter at least one subject with a valid grade and credit value."
            : "Please fix the highlighted subject fields before saving.",
      });
      return;
    }

    setSaving(true);
    try {
      await sendData(metrics.gpa);

      const cleanSubjects = subjects
        .filter((sub) => sub.grade && Number(sub.credit) > 0)
        .map((sub, idx) => ({
          id: sub.id,
          name: (sub.name || "").trim() || `Subject ${idx + 1}`,
          code: (sub.code || "").trim() || "—",
          grade: sub.grade,
          credit: Number(sub.credit),
        }));

      const saved = await addHistoryRecord({
        type: "GPA",
        semesterName: semester,
        gpa: metrics.gpaNumber,
        totalCredits: metrics.totalCredits,
        subjects: cleanSubjects,
      });

      setSavedResult({
        gpa: metrics.gpa,
        semester,
        totalCredits: metrics.totalCredits,
        subjectCount: cleanSubjects.length,
        cgpa: saved.cgpa,
      });

      setStatusMessage({
        type: "success",
        text: `${semester} GPA (${metrics.gpa}) calculated and saved to History!`,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="theme-card">
      <div style={{ marginBottom: "1rem" }}>
        <div className="page-eyebrow">
          <i className="bi bi-calculator"></i> Semester GPA Calculator
        </div>
        <h2 className="serif-heading" style={{ fontSize: "1.65rem", marginBottom: "0.3rem" }}>
          Enter Your Subjects &amp; Grades
        </h2>
        <p style={{ color: "var(--color-text-muted)", margin: 0, fontSize: "0.94rem" }}>
          GPA updates automatically as you enter grades and credits. Save when ready to track history and CGPA.
        </p>
      </div>

      <Popup semester={semester} setSemester={setSemester} />

      <div className="subject-rows-list">
        {subjects.map((sub, idx) => (
          <Calculation
            key={sub.id}
            index={idx}
            data={sub}
            onChange={(field, value) => handleChange(sub.id, field, value)}
            onRemove={() => removeForm(sub.id)}
            canRemove={subjects.length > 1}
            errors={showErrors ? metrics.rowErrors[sub.id] : {}}
          />
        ))}
      </div>

      {statusMessage && (
        <div
          className={`theme-alert ${statusMessage.type === "success" ? "alert-strong" : ""}`}
          style={{ marginBottom: "1rem" }}
          role="status"
        >
          <i
            className={`bi ${
              statusMessage.type === "success" ? "bi-check-circle-fill" : "bi-exclamation-triangle-fill"
            }`}
          ></i>
          <span>{statusMessage.text}</span>
        </div>
      )}

      {savedResult && (
        <div
          className="theme-card"
          style={{
            marginBottom: "1rem",
            backgroundColor: "rgba(221, 174, 173, 0.24)",
            borderColor: "var(--color-secondary)",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
            <div>
              <div className="field-label">{savedResult.semester} Final Result</div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", fontWeight: 700, color: "var(--color-primary)" }}>
                GPA: {savedResult.gpa} <span style={{ fontSize: "1rem", fontWeight: 600 }}>/ 10.00</span>
              </div>
              <div style={{ fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
                {savedResult.subjectCount} subjects &bull; {savedResult.totalCredits} total credits &bull; Updated Cumulative CGPA: <strong>{Number(savedResult.cgpa).toFixed(2)}</strong>
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              <Link to="/score" className="btn-secondary-theme">
                <i className="bi bi-bar-chart-line"></i> View Score
              </Link>
              <Link to="/history" className="btn-primary-theme">
                <i className="bi bi-clock-history"></i> View History
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="calculator-actions">
        <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
          <button type="button" className="btn-secondary-theme" onClick={addForm}>
            <i className="bi bi-plus-circle"></i> Add Subject
          </button>
          <button type="button" className="btn-secondary-theme" onClick={handleReset}>
            <i className="bi bi-arrow-counterclockwise"></i> Reset
          </button>
        </div>

        <button
          type="button"
          className="btn-primary-theme"
          onClick={handleCalculate}
          disabled={saving}
        >
          <i className="bi bi-check2-circle"></i>
          {saving ? "Saving..." : "Calculate & Save GPA"}
        </button>
      </div>
    </div>
  );
}

export default Content;

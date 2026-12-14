import React, { useState } from "react";
import { SEMESTER_OPTIONS } from "../utils/gradeUtils";

function Popup({ semester, setSemester }) {
  const [showPopup, setShowPopup] = useState(() => !semester);
  const [error, setError] = useState("");

  function handleSelect(e) {
    setSemester(e.target.value);
    if (e.target.value) setError("");
  }

  const sendSemester = async (selected) => {
    try {
      await fetch("/semester", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ semester: selected }),
      });
    } catch {
      // Backend optional; semester state still updates locally
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!semester) {
      setError("Please select a semester to continue.");
      return;
    }
    await sendSemester(semester);
    setShowPopup(false);
  };

  return (
    <div>
      {showPopup && (
        <div className="modal-backdrop-theme" role="dialog" aria-modal="true" aria-labelledby="semester-modal-title">
          <form className="modal-card-theme" onSubmit={handleSubmit}>
            <div className="page-eyebrow">
              <i className="bi bi-calendar3"></i> Semester Setup
            </div>
            <h2 id="semester-modal-title" className="serif-heading" style={{ marginBottom: "0.45rem" }}>
              Select Your Semester
            </h2>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "1.1rem", fontSize: "0.94rem" }}>
              Choose the semester you are calculating GPA for. You can switch semesters anytime.
            </p>

            <div className="field-group" style={{ marginBottom: "1rem" }}>
              <label className="field-label" htmlFor="popup-semester-select">
                Semester
              </label>
              <select
                id="popup-semester-select"
                className={`theme-select ${error ? "input-error" : ""}`}
                onChange={handleSelect}
                value={semester}
              >
                <option value="">-- Choose Semester --</option>
                {SEMESTER_OPTIONS.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
              {error && <span className="error-text">{error}</span>}
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.65rem" }}>
              <button
                type="button"
                className="btn-secondary-theme"
                onClick={() => {
                  if (!semester) setSemester("Semester 1");
                  setShowPopup(false);
                }}
              >
                Use {semester || "Semester 1"}
              </button>
              <button type="submit" className="btn-primary-theme">
                Continue <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="calculator-bar">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <span className="badge-pill badge-solid">
            <i className="bi bi-mortarboard-fill"></i>
            {semester || "No Semester Selected"}
          </span>
          <select
            aria-label="Quick change semester"
            className="theme-select"
            style={{ width: "auto", minWidth: "165px", padding: "0.42rem 0.75rem" }}
            value={semester}
            onChange={(e) => {
              setSemester(e.target.value);
              if (e.target.value) sendSemester(e.target.value);
            }}
          >
            <option value="">Select Semester</option>
            {SEMESTER_OPTIONS.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="btn-secondary-theme"
          style={{ padding: "0.45rem 0.85rem", fontSize: "0.85rem" }}
          onClick={() => setShowPopup(true)}
        >
          <i className="bi bi-sliders"></i> Semester Picker
        </button>
      </div>
    </div>
  );
}

export default Popup;

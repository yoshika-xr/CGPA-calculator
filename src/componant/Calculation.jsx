import React from "react";
import { GRADE_SCALE } from "../utils/gradeUtils";

function Calculation({ data, index, onChange, onRemove, canRemove, errors = {} }) {
  return (
    <div className="subject-row-card">
      <div className="field-group">
        <label className="field-label" htmlFor={`sub-name-${data.id}`}>
          Subject {index + 1} Name
        </label>
        <input
          id={`sub-name-${data.id}`}
          type="text"
          className="theme-input"
          placeholder="e.g. Data Structures"
          value={data.name}
          onChange={(e) => onChange("name", e.target.value)}
        />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor={`sub-code-${data.id}`}>
          Subject Code
        </label>
        <input
          id={`sub-code-${data.id}`}
          type="text"
          className="theme-input"
          placeholder="e.g. CS201"
          value={data.code}
          onChange={(e) => onChange("code", e.target.value)}
        />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor={`sub-grade-${data.id}`}>
          Grade
        </label>
        <select
          id={`sub-grade-${data.id}`}
          className={`theme-select ${errors.grade ? "input-error" : ""}`}
          value={data.grade}
          onChange={(e) => onChange("grade", e.target.value)}
        >
          <option value="" disabled>
            Select grade
          </option>
          {GRADE_SCALE.map((item) => (
            <option key={item.grade} value={item.grade}>
              {item.grade} ({item.points})
            </option>
          ))}
        </select>
        {errors.grade && <span className="error-text">{errors.grade}</span>}
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor={`sub-credit-${data.id}`}>
          Credits
        </label>
        <input
          id={`sub-credit-${data.id}`}
          type="number"
          min="0.5"
          max="30"
          step="0.5"
          className={`theme-input ${errors.credit ? "input-error" : ""}`}
          placeholder="e.g. 4"
          value={data.credit}
          onChange={(e) => onChange("credit", e.target.value)}
        />
        {errors.credit && <span className="error-text">{errors.credit}</span>}
      </div>

      <button
        type="button"
        className="remove-row-btn"
        onClick={onRemove}
        disabled={!canRemove}
        title={canRemove ? "Remove subject" : "At least one subject row is required"}
        aria-label={`Remove subject ${index + 1}`}
      >
        <i className="bi bi-x-lg"></i>
      </button>
    </div>
  );
}

export default Calculation;

import React from "react";
import { Link } from "react-router-dom";
import Percenatge from "./percenatge";
import { useHistory } from "../context/HistoryContext";

function SemesterBarChart({ data }) {
  if (!data || data.length === 0) return null;

  const chartHeight = 230;
  const topPad = 24;
  const bottomPad = 42;
  const plotHeight = chartHeight - topPad - bottomPad;
  const barWidth = 44;
  const gap = 28;
  const leftPad = 36;
  const chartWidth = Math.max(460, leftPad + data.length * (barWidth + gap) + 20);

  return (
    <div className="bar-chart-wrap">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        style={{ width: "100%", minWidth: "360px", height: "auto", display: "block" }}
        role="img"
        aria-label="Semester-wise GPA comparison bar chart"
      >
        {[0, 2, 4, 6, 8, 10].map((tick) => {
          const y = topPad + plotHeight - (tick / 10) * plotHeight;
          return (
            <g key={tick}>
              <line
                x1={leftPad}
                y1={y}
                x2={chartWidth - 10}
                y2={y}
                stroke="rgba(113, 59, 75, 0.14)"
                strokeDasharray={tick === 0 ? undefined : "4 4"}
              />
              <text
                x={leftPad - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fontWeight="600"
                fill="rgb(166, 95, 112)"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {data.map((item, idx) => {
          const clampedGpa = Math.max(0, Math.min(10, Number(item.gpa) || 0));
          const barH = (clampedGpa / 10) * plotHeight;
          const x = leftPad + 12 + idx * (barWidth + gap);
          const y = topPad + plotHeight - barH;
          const shortLabel = item.semester.replace("Semester ", "Sem ");

          return (
            <g key={item.semester}>
              <rect
                x={x}
                y={topPad}
                width={barWidth}
                height={plotHeight}
                rx="8"
                fill="rgba(221, 174, 173, 0.2)"
              />
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx="8"
                fill={idx % 2 === 0 ? "rgb(113, 59, 75)" : "rgb(166, 95, 112)"}
              >
                <title>
                  {item.semester}: GPA {clampedGpa.toFixed(2)} ({item.credits} credits)
                </title>
              </rect>
              <text
                x={x + barWidth / 2}
                y={Math.max(14, y - 6)}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="rgb(113, 59, 75)"
              >
                {clampedGpa.toFixed(2)}
              </text>
              <text
                x={x + barWidth / 2}
                y={chartHeight - 16}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="rgb(74, 36, 48)"
              >
                {shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ScoreDashboard() {
  const { dashboardStats, history } = useHistory();
  const {
    currentCgpa,
    totalSemesters,
    totalCredits,
    highestGpa,
    lowestGpa,
    semesterBreakdown,
    standing,
    percentageEquivalent,
  } = dashboardStats;

  const hasData = history.length > 0;

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">
            <i className="bi bi-bar-chart-line"></i> Academic Analytics
          </div>
          <h2 className="page-title">Score Dashboard</h2>
          <p className="page-subtitle">
            Real-time overview of your cumulative CGPA, semester-by-semester progression, credits earned, and academic standing.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
          <Link to="/gpa" className="btn-secondary-theme">
            <i className="bi bi-plus-circle"></i> Calculate GPA
          </Link>
          <Link to="/cgpa" className="btn-primary-theme">
            <i className="bi bi-layers"></i> Calculate CGPA
          </Link>
        </div>
      </div>

      {!hasData ? (
        <div className="theme-card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
          <span
            className="stat-icon-wrap"
            style={{ width: 60, height: 60, fontSize: "1.6rem", margin: "0 auto 1rem" }}
          >
            <i className="bi bi-graph-up"></i>
          </span>
          <h3 className="serif-heading" style={{ fontSize: "1.6rem" }}>
            Your Score Dashboard Is Ready
          </h3>
          <p style={{ color: "var(--color-text-muted)", maxWidth: 520, margin: "0.5rem auto 1.5rem" }}>
            Save a semester GPA or an overall CGPA calculation to see your live charts, highest and lowest GPAs, and total credits automatically appear here.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link to="/gpa" className="btn-primary-theme">
              Start with GPA Calculator
            </Link>
            <Link to="/cgpa" className="btn-secondary-theme">
              Go to CGPA Calculator
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Top KPI Row */}
          <div className="cards-grid-4" style={{ marginBottom: "1.5rem" }}>
            <div className="stat-card">
              <span className="stat-icon-wrap">
                <i className="bi bi-award-fill"></i>
              </span>
              <span className="stat-label">Current CGPA</span>
              <span className="stat-value">{currentCgpa.toFixed(2)}</span>
              <span className="stat-sub">Approx. {percentageEquivalent}% scale</span>
            </div>

            <div className="stat-card">
              <span className="stat-icon-wrap">
                <i className="bi bi-calendar-check"></i>
              </span>
              <span className="stat-label">Semesters Completed</span>
              <span className="stat-value">{totalSemesters}</span>
              <span className="stat-sub">Unique semesters recorded</span>
            </div>

            <div className="stat-card">
              <span className="stat-icon-wrap">
                <i className="bi bi-bookmark-check"></i>
              </span>
              <span className="stat-label">Total Credits Earned</span>
              <span className="stat-value">{totalCredits}</span>
              <span className="stat-sub">Across recorded semesters</span>
            </div>

            <div className="stat-card">
              <span className="stat-icon-wrap">
                <i className="bi bi-trophy"></i>
              </span>
              <span className="stat-label">Highest &amp; Lowest GPA</span>
              <span className="stat-value" style={{ fontSize: "1.45rem" }}>
                {highestGpa ? highestGpa.gpa.toFixed(2) : "—"} /{" "}
                {lowestGpa ? lowestGpa.gpa.toFixed(2) : "—"}
              </span>
              <span className="stat-sub">
                {highestGpa ? `Peak: ${highestGpa.semester}` : "No semester data"}
                {lowestGpa && highestGpa?.semester !== lowestGpa?.semester
                  ? ` • Low: ${lowestGpa.semester}`
                  : ""}
              </span>
            </div>
          </div>

          {/* Performance Gauge + Semester Chart */}
          <div className="two-col-layout" style={{ marginBottom: "1.5rem" }}>
            <div className="theme-card">
              <div className="calculator-bar" style={{ marginBottom: "1rem" }}>
                <div>
                  <h3 className="serif-heading" style={{ margin: 0, fontSize: "1.35rem" }}>
                    Semester-wise GPA Comparison
                  </h3>
                  <span style={{ fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
                    Visual comparison of each completed semester on a 10.0 scale
                  </span>
                </div>
                <span className="badge-pill">{semesterBreakdown.length} Semesters</span>
              </div>

              {semesterBreakdown.length > 0 ? (
                <SemesterBarChart data={semesterBreakdown} />
              ) : (
                <p style={{ color: "var(--color-text-muted)" }}>
                  Add semester-level records in GPA or CGPA Calculator to render the comparison chart.
                </p>
              )}
            </div>

            <div className="score-highlight-card">
              <div
                className="badge-pill"
                style={{
                  backgroundColor: "rgba(247, 238, 229, 0.2)",
                  color: "rgb(247, 238, 229)",
                  marginBottom: "0.75rem",
                }}
              >
                <i className="bi bi-stars"></i> Overall Performance
              </div>

              <h3 className="serif-heading" style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>
                {standing.label}
              </h3>

              <Percenatge gpa={currentCgpa} label="CGPA" dark size={180} />

              <p style={{ fontSize: "0.88rem", margin: "1rem 0 0.75rem", opacity: 0.92 }}>
                {standing.description}
              </p>

              <div className="score-meta-grid">
                <div className="score-meta-box">
                  <span className="score-meta-label">Highest GPA</span>
                  <span className="score-meta-value">
                    {highestGpa ? highestGpa.gpa.toFixed(2) : "—"}
                  </span>
                </div>
                <div className="score-meta-box">
                  <span className="score-meta-label">Lowest GPA</span>
                  <span className="score-meta-value">
                    {lowestGpa ? lowestGpa.gpa.toFixed(2) : "—"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Progress Bars */}
          {semesterBreakdown.length > 0 && (
            <div className="theme-card">
              <h3 className="serif-heading" style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>
                Semester Performance Breakdown
              </h3>
              <div className="cards-grid-2">
                {semesterBreakdown.map((item) => {
                  const creditShare =
                    totalCredits > 0 ? ((item.credits / totalCredits) * 100).toFixed(1) : "0.0";
                  return (
                    <div
                      key={item.semester}
                      style={{
                        padding: "0.95rem 1rem",
                        borderRadius: "12px",
                        backgroundColor: "var(--color-surface-muted)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "0.45rem",
                        }}
                      >
                        <strong style={{ color: "var(--color-primary)" }}>{item.semester}</strong>
                        <span className="badge-pill badge-solid">{item.gpa.toFixed(2)} GPA</span>
                      </div>

                      <div className="progress-track" style={{ marginBottom: "0.45rem" }}>
                        <div
                          className="progress-fill"
                          style={{ width: `${Math.min(100, item.gpa * 10)}%` }}
                        ></div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "0.82rem",
                          color: "var(--color-text-muted)",
                        }}
                      >
                        <span>Credits: {item.credits}</span>
                        <span>{creditShare}% of total credits</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ScoreDashboard;

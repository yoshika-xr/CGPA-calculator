import React from "react";
import {
  CircularProgressbarWithChildren,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function Percenatge({ gpa = 0, label = "GPA", dark = false, size = 180 }) {
  const numericValue = Number.isFinite(Number(gpa)) ? Number(gpa) : 0;
  const clamped = Math.max(0, Math.min(10, numericValue));

  return (
    <div style={{ width: size, margin: "0 auto" }}>
      <CircularProgressbarWithChildren
        value={clamped}
        maxValue={10}
        strokeWidth={10}
        styles={buildStyles({
          pathColor: dark ? "rgb(247, 238, 229)" : "rgb(113, 59, 75)",
          trailColor: dark
            ? "rgba(221, 174, 173, 0.3)"
            : "rgba(221, 174, 173, 0.45)",
          strokeLinecap: "round",
        })}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              margin: 0,
              fontSize: size >= 170 ? "2.4rem" : "1.9rem",
              fontWeight: 700,
              fontFamily: "var(--font-serif)",
              color: dark ? "rgb(247, 238, 229)" : "rgb(113, 59, 75)",
              lineHeight: 1.1,
            }}
          >
            {clamped.toFixed(2)}
          </div>

          <p
            style={{
              margin: "0.2rem 0 0",
              fontSize: "0.82rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: dark ? "rgb(221, 174, 173)" : "rgb(166, 95, 112)",
            }}
          >
            {label}
          </p>
        </div>
      </CircularProgressbarWithChildren>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "0.5rem",
          fontSize: "0.78rem",
          fontWeight: 600,
          color: dark ? "rgb(221, 174, 173)" : "rgb(166, 95, 112)",
        }}
      >
        <span>0.0</span>
        <span>10.0</span>
      </div>
    </div>
  );
}

export default Percenatge;

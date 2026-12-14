import React, { useCallback, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { HistoryProvider } from "./context/HistoryContext";
import Header from "./componant/Header";
import Footer from "./componant/Footer";
import Home from "./componant/Home";
import Content from "./componant/Content";
import Sidebar from "./componant/Sidebar";
import CgpaCalculator from "./componant/CgpaCalculator";
import ScoreDashboard from "./componant/ScoreDashboard";
import History from "./componant/History";
import About from "./componant/About";

function GpaPage() {
  const [semester, setSemester] = useState("Semester 1");
  const [gpaMetrics, setGpaMetrics] = useState({
    gpa: "0.00",
    totalCredits: 0,
    totalPoints: 0,
    validSubjectsCount: 0,
  });

  const handleMetricsChange = useCallback((nextMetrics) => {
    setGpaMetrics(nextMetrics);
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">
            <i className="bi bi-calculator"></i> Semester Grade Point Average
          </div>
          <h2 className="page-title">GPA Calculator</h2>
          <p className="page-subtitle">
            Add your subjects, codes, grades, and credits to calculate your semester GPA accurately.
          </p>
        </div>
      </div>

      <div className="two-col-layout">
        <Content
          semester={semester}
          setSemester={setSemester}
          onMetricsChange={handleMetricsChange}
        />
        <Sidebar gpaMetrics={gpaMetrics} semester={semester} />
      </div>
    </div>
  );
}

function App() {
  return (
    <HistoryProvider>
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gpa" element={<GpaPage />} />
          <Route path="/cgpa" element={<CgpaCalculator />} />
          <Route path="/score" element={<ScoreDashboard />} />
          <Route path="/history" element={<History />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </HistoryProvider>
  );
}

export default App;

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { computeDashboardStats } from "../utils/gradeUtils";

const STORAGE_KEY = "educalc_calculation_history_v1";
const HistoryContext = createContext(null);

function readLocalHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalHistory(records) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (error) {
    console.error("Failed to persist history locally:", error);
  }
}

export function HistoryProvider({ children }) {
  const [history, setHistory] = useState(() => readLocalHistory());
  const [loading, setLoading] = useState(true);
  const [storageMode, setStorageMode] = useState("local");

  useEffect(() => {
    let active = true;

    async function loadHistory() {
      const localRecords = readLocalHistory();
      try {
        const response = await fetch("/api/history");
        if (!response.ok) throw new Error("Backend unavailable");
        const serverRecords = await response.json();

        if (!active) return;

        if (Array.isArray(serverRecords)) {
          // Merge any local-only records into server results
          const seen = new Set(serverRecords.map((item) => item.id));
          const merged = [
            ...serverRecords,
            ...localRecords.filter((item) => !seen.has(item.id)),
          ].sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );

          setHistory(merged);
          writeLocalHistory(merged);
          setStorageMode("server");
        }
      } catch {
        if (!active) return;
        setHistory(localRecords);
        setStorageMode("local");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadHistory();
    return () => {
      active = false;
    };
  }, []);

  const dashboardStats = useMemo(() => computeDashboardStats(history), [history]);

  const addHistoryRecord = async (input) => {
    const baseRecord = {
      id: input.id || crypto.randomUUID(),
      type: input.type === "CGPA" ? "CGPA" : "GPA",
      semesterName: input.semesterName,
      gpa: input.gpa !== null && input.gpa !== undefined ? Number(input.gpa) : null,
      cgpa: input.cgpa !== null && input.cgpa !== undefined ? Number(input.cgpa) : null,
      totalCredits: Number(input.totalCredits),
      subjects: input.subjects || [],
      semesters: input.semesters || [],
      createdAt: input.createdAt || new Date().toISOString(),
    };

    // If saving a GPA record without an explicit CGPA, compute cumulative CGPA including this record
    if (baseRecord.type === "GPA" && baseRecord.cgpa === null) {
      const projectedStats = computeDashboardStats([baseRecord, ...history]);
      baseRecord.cgpa = projectedStats.currentCgpa;
    }

    const nextHistory = [
      baseRecord,
      ...history.filter((item) => item.id !== baseRecord.id),
    ];
    setHistory(nextHistory);
    writeLocalHistory(nextHistory);

    try {
      const response = await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(baseRecord),
      });
      if (response.ok) {
        setStorageMode("server");
      }
    } catch {
      setStorageMode("local");
    }

    return baseRecord;
  };

  const deleteHistoryRecord = async (id) => {
    const nextHistory = history.filter((item) => item.id !== id);
    setHistory(nextHistory);
    writeLocalHistory(nextHistory);

    try {
      await fetch(`/api/history/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    } catch {
      // Local deletion already persisted
    }
  };

  const clearHistory = async () => {
    setHistory([]);
    writeLocalHistory([]);

    try {
      await fetch("/api/history", { method: "DELETE" });
    } catch {
      // Local clear already persisted
    }
  };

  const value = {
    history,
    loading,
    storageMode,
    dashboardStats,
    addHistoryRecord,
    deleteHistoryRecord,
    clearHistory,
  };

  return <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useHistory() {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error("useHistory must be used within a HistoryProvider");
  }
  return context;
}

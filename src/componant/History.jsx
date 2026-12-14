import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useHistory } from "../context/HistoryContext";
import { formatRecordDate } from "../utils/gradeUtils";

function History() {
  const { history, loading, deleteHistoryRecord, clearHistory } = useHistory();
  const [filterType, setFilterType] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const filteredHistory = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return history.filter((item) => {
      const matchesType = filterType === "ALL" || item.type === filterType;
      if (!matchesType) return false;
      if (!query) return true;

      const inSemester = (item.semesterName || "").toLowerCase().includes(query);
      const inSubjects =
        Array.isArray(item.subjects) &&
        item.subjects.some(
          (sub) =>
            (sub.name || "").toLowerCase().includes(query) ||
            (sub.code || "").toLowerCase().includes(query)
        );
      return inSemester || inSubjects;
    });
  }, [history, filterType, searchTerm]);

  const handleDelete = async (id) => {
    await deleteHistoryRecord(id);
    if (selectedRecord?.id === id) {
      setSelectedRecord(null);
    }
  };

  const handleClearAll = async () => {
    await clearHistory();
    setConfirmClearAll(false);
    setSelectedRecord(null);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">
            <i className="bi bi-clock-history"></i> Saved Calculations
          </div>
          <h2 className="page-title">Calculation History</h2>
          <p className="page-subtitle">
            Review every saved GPA and CGPA calculation, inspect subject or semester details, or manage stored records.
          </p>
        </div>

        {history.length > 0 && (
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            {!confirmClearAll ? (
              <button
                type="button"
                className="btn-danger-soft"
                onClick={() => setConfirmClearAll(true)}
              >
                <i className="bi bi-trash3"></i> Clear All History
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-primary-theme"
                  onClick={handleClearAll}
                >
                  Confirm Clear All
                </button>
                <button
                  type="button"
                  className="btn-secondary-theme"
                  onClick={() => setConfirmClearAll(false)}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div
        className="theme-card"
        style={{
          marginBottom: "1.25rem",
          padding: "1rem 1.25rem",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.85rem",
        }}
      >
        <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
          {["ALL", "GPA", "CGPA"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilterType(type)}
              className={filterType === type ? "btn-primary-theme" : "btn-secondary-theme"}
              style={{ padding: "0.45rem 0.9rem", fontSize: "0.86rem" }}
            >
              {type === "ALL" ? `All (${history.length})` : type}
            </button>
          ))}
        </div>

        <div style={{ minWidth: "230px", flex: "1 1 240px", maxWidth: "340px" }}>
          <input
            type="search"
            className="theme-input"
            placeholder="Search by semester or subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search calculation history"
          />
        </div>
      </div>

      {loading ? (
        <div className="theme-card" style={{ textAlign: "center", padding: "2.5rem" }}>
          Loading calculation history...
        </div>
      ) : filteredHistory.length === 0 ? (
        <div className="theme-card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
          <span
            className="stat-icon-wrap"
            style={{ width: 58, height: 58, fontSize: "1.5rem", margin: "0 auto 0.9rem" }}
          >
            <i className="bi bi-journal-x"></i>
          </span>
          <h3 className="serif-heading" style={{ fontSize: "1.45rem" }}>
            {history.length === 0 ? "No Saved Calculations Yet" : "No Matching Records Found"}
          </h3>
          <p style={{ color: "var(--color-text-muted)", maxWidth: 480, margin: "0.4rem auto 1.25rem" }}>
            {history.length === 0
              ? "Every GPA and CGPA calculation you save will appear here and remain available after refreshing or reopening."
              : "Try clearing the search box or switching the filter tab."}
          </p>
          {history.length === 0 && (
            <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
              <Link to="/gpa" className="btn-primary-theme">
                Calculate GPA
              </Link>
              <Link to="/cgpa" className="btn-secondary-theme">
                Calculate CGPA
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="theme-card" style={{ padding: "0.5rem 0" }}>
          <div className="theme-table-wrap">
            <table className="theme-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Semester Name</th>
                  <th>GPA</th>
                  <th>CGPA</th>
                  <th>Total Credits</th>
                  <th>Calculation Date</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <span
                        className={`badge-pill ${
                          record.type === "CGPA" ? "badge-solid" : ""
                        }`}
                      >
                        {record.type}
                      </span>
                    </td>
                    <td>
                      <strong>{record.semesterName}</strong>
                    </td>
                    <td>
                      {record.gpa !== null && record.gpa !== undefined
                        ? Number(record.gpa).toFixed(2)
                        : "—"}
                    </td>
                    <td>
                      <strong>
                        {record.cgpa !== null && record.cgpa !== undefined
                          ? Number(record.cgpa).toFixed(2)
                          : "—"}
                      </strong>
                    </td>
                    <td>{record.totalCredits}</td>
                    <td style={{ color: "var(--color-text-muted)", fontSize: "0.86rem" }}>
                      {formatRecordDate(record.createdAt)}
                    </td>
                    <td>
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
                        <button
                          type="button"
                          className="btn-secondary-theme"
                          style={{ padding: "0.4rem 0.75rem", fontSize: "0.83rem" }}
                          onClick={() => setSelectedRecord(record)}
                        >
                          <i className="bi bi-eye"></i> View
                        </button>
                        <button
                          type="button"
                          className="btn-danger-soft"
                          onClick={() => handleDelete(record.id)}
                          aria-label={`Delete ${record.semesterName}`}
                        >
                          <i className="bi bi-trash"></i> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Record Details Modal */}
      {selectedRecord && (
        <div
          className="modal-backdrop-theme"
          role="dialog"
          aria-modal="true"
          aria-labelledby="record-detail-title"
          onClick={() => setSelectedRecord(null)}
        >
          <div className="modal-card-theme" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "1rem",
                marginBottom: "1rem",
              }}
            >
              <div>
                <span className="badge-pill badge-solid" style={{ marginBottom: "0.4rem" }}>
                  {selectedRecord.type} Record
                </span>
                <h3 id="record-detail-title" className="serif-heading" style={{ margin: 0 }}>
                  {selectedRecord.semesterName}
                </h3>
                <span style={{ fontSize: "0.84rem", color: "var(--color-text-muted)" }}>
                  Saved on {formatRecordDate(selectedRecord.createdAt)}
                </span>
              </div>

              <button
                type="button"
                className="btn-secondary-theme"
                style={{ padding: "0.4rem 0.7rem" }}
                onClick={() => setSelectedRecord(null)}
                aria-label="Close record details"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="cards-grid-3" style={{ marginBottom: "1.25rem" }}>
              <div className="stat-card" style={{ padding: "0.9rem" }}>
                <span className="stat-label">GPA</span>
                <span className="stat-value" style={{ fontSize: "1.45rem" }}>
                  {selectedRecord.gpa !== null && selectedRecord.gpa !== undefined
                    ? Number(selectedRecord.gpa).toFixed(2)
                    : "—"}
                </span>
              </div>
              <div className="stat-card" style={{ padding: "0.9rem" }}>
                <span className="stat-label">CGPA</span>
                <span className="stat-value" style={{ fontSize: "1.45rem" }}>
                  {selectedRecord.cgpa !== null && selectedRecord.cgpa !== undefined
                    ? Number(selectedRecord.cgpa).toFixed(2)
                    : "—"}
                </span>
              </div>
              <div className="stat-card" style={{ padding: "0.9rem" }}>
                <span className="stat-label">Credits</span>
                <span className="stat-value" style={{ fontSize: "1.45rem" }}>
                  {selectedRecord.totalCredits}
                </span>
              </div>
            </div>

            {selectedRecord.type === "GPA" && Array.isArray(selectedRecord.subjects) && (
              <div className="theme-table-wrap">
                <table className="theme-table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Code</th>
                      <th>Grade</th>
                      <th>Credits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedRecord.subjects.map((sub, i) => (
                      <tr key={sub.id || i}>
                        <td>{sub.name || `Subject ${i + 1}`}</td>
                        <td>{sub.code || "—"}</td>
                        <td>
                          <span className="badge-pill">{sub.grade}</span>
                        </td>
                        <td>{sub.credit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {selectedRecord.type === "CGPA" && Array.isArray(selectedRecord.semesters) && (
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
                    {selectedRecord.semesters.map((sem, i) => (
                      <tr key={sem.semester || i}>
                        <td>{sem.semester}</td>
                        <td>{Number(sem.gpa).toFixed(2)}</td>
                        <td>{sem.credits}</td>
                        <td>{(Number(sem.gpa) * Number(sem.credits)).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.65rem", marginTop: "1.25rem" }}>
              <button
                type="button"
                className="btn-danger-soft"
                onClick={() => handleDelete(selectedRecord.id)}
              >
                <i className="bi bi-trash"></i> Delete Record
              </button>
              <button
                type="button"
                className="btn-primary-theme"
                onClick={() => setSelectedRecord(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default History;

import express from "express";
import cors from "cors";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "data");
const HISTORY_FILE = path.join(DATA_DIR, "history.json");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Ensure data directory and history.json exist
async function ensureHistoryFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(HISTORY_FILE);
  } catch {
    await fs.writeFile(HISTORY_FILE, "[]", "utf8");
  }
}

async function readHistory() {
  await ensureHistoryFile();
  try {
    const raw = await fs.readFile(HISTORY_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeHistory(records) {
  await ensureHistoryFile();
  await fs.writeFile(HISTORY_FILE, JSON.stringify(records, null, 2), "utf8");
}

// Existing endpoints preserved
app.post("/calculate", (req, res) => {
  const { subjects, gpa, semester } = req.body || {};
  console.log("subjects:", subjects);
  console.log("GPA:", gpa);
  console.log("semester:", semester);
  res.json({ message: "received", gpa, semester });
});

app.post("/semester", (req, res) => {
  const { semester } = req.body || {};
  if (!semester) {
    return res.status(400).json({ error: "Semester is required" });
  }
  res.json({ message: "Semester received", semester });
});

// History API endpoints
app.get("/api/history", async (_req, res) => {
  try {
    const records = await readHistory();
    res.json(records);
  } catch (error) {
    console.error("Failed to read history:", error);
    res.status(500).json({ error: "Failed to load calculation history" });
  }
});

app.post("/api/history", async (req, res) => {
  try {
    const payload = req.body || {};
    const type = payload.type === "CGPA" ? "CGPA" : "GPA";
    const totalCredits = Number(payload.totalCredits);

    if (!Number.isFinite(totalCredits) || totalCredits <= 0) {
      return res.status(400).json({ error: "Total credits must be greater than 0" });
    }

    const gpaValue = payload.gpa !== null && payload.gpa !== undefined ? Number(payload.gpa) : null;
    const cgpaValue = payload.cgpa !== null && payload.cgpa !== undefined ? Number(payload.cgpa) : null;

    if (type === "GPA" && (!Number.isFinite(gpaValue) || gpaValue < 0 || gpaValue > 10)) {
      return res.status(400).json({ error: "Valid GPA (0 to 10) is required" });
    }

    if (type === "CGPA" && (!Number.isFinite(cgpaValue) || cgpaValue < 0 || cgpaValue > 10)) {
      return res.status(400).json({ error: "Valid CGPA (0 to 10) is required" });
    }

    const record = {
      id: payload.id || crypto.randomUUID(),
      type,
      semesterName: String(payload.semesterName || (type === "GPA" ? "Semester 1" : "Overall CGPA")).trim(),
      gpa: gpaValue !== null ? Number(gpaValue.toFixed(2)) : null,
      cgpa: cgpaValue !== null ? Number(cgpaValue.toFixed(2)) : null,
      totalCredits: Number(totalCredits.toFixed(2)),
      subjects: Array.isArray(payload.subjects) ? payload.subjects : [],
      semesters: Array.isArray(payload.semesters) ? payload.semesters : [],
      createdAt: payload.createdAt || new Date().toISOString(),
    };

    const existing = await readHistory();
    const updated = [record, ...existing.filter((item) => item.id !== record.id)];
    await writeHistory(updated);

    res.status(201).json(record);
  } catch (error) {
    console.error("Failed to save history:", error);
    res.status(500).json({ error: "Failed to save calculation history" });
  }
});

app.delete("/api/history/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await readHistory();
    const filtered = existing.filter((item) => item.id !== id);

    if (filtered.length === existing.length) {
      return res.status(404).json({ error: "Record not found" });
    }

    await writeHistory(filtered);
    res.json({ message: "Record deleted", id });
  } catch (error) {
    console.error("Failed to delete record:", error);
    res.status(500).json({ error: "Failed to delete record" });
  }
});

app.delete("/api/history", async (_req, res) => {
  try {
    await writeHistory([]);
    res.json({ message: "All history cleared" });
  } catch (error) {
    console.error("Failed to clear history:", error);
    res.status(500).json({ error: "Failed to clear history" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export const GRADE_SCALE = [
  { grade: "O", points: 10, label: "Outstanding (90-100%)" },
  { grade: "A+", points: 9, label: "Excellent (80-89%)" },
  { grade: "A", points: 8, label: "Very Good (70-79%)" },
  { grade: "A-", points: 7.5, label: "Good High (65-69%)" },
  { grade: "B+", points: 7, label: "Good (60-64%)" },
  { grade: "B", points: 6, label: "Above Average (55-59%)" },
  { grade: "B-", points: 5.5, label: "Average High (50-54%)" },
  { grade: "C+", points: 5, label: "Average (45-49%)" },
  { grade: "C", points: 4.5, label: "Satisfactory (40-44%)" },
  { grade: "C-", points: 4, label: "Pass High (35-39%)" },
  { grade: "D+", points: 3.5, label: "Pass (32-34%)" },
  { grade: "D", points: 3, label: "Marginal Pass (30-31%)" },
  { grade: "F", points: 0, label: "Fail (< 30%)" },
];

export const GRADE_POINTS_MAP = Object.fromEntries(
  GRADE_SCALE.map((item) => [item.grade, item.points])
);

export const SEMESTER_OPTIONS = [
  "Semester 1",
  "Semester 2",
  "Semester 3",
  "Semester 4",
  "Semester 5",
  "Semester 6",
  "Semester 7",
  "Semester 8",
];

export function getGradePoint(grade) {
  const normalized = String(grade || "").trim().toUpperCase();
  return GRADE_POINTS_MAP[normalized] ?? 0;
}

export function isValidGrade(grade) {
  const normalized = String(grade || "").trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(GRADE_POINTS_MAP, normalized);
}

export function calculateGpaMetrics(subjects) {
  let totalPoints = 0;
  let totalCredits = 0;
  let validSubjectsCount = 0;
  const rowErrors = {};
  let hasBlockingErrors = false;

  subjects.forEach((sub) => {
    const hasNameOrCode = Boolean((sub.name || "").trim() || (sub.code || "").trim());
    const hasGrade = Boolean((sub.grade || "").trim());
    const hasCredit = sub.credit !== "" && sub.credit !== null && sub.credit !== undefined;
    const creditNum = Number(sub.credit);

    const errors = {};

    if (hasCredit) {
      if (!Number.isFinite(creditNum) || creditNum <= 0) {
        errors.credit = "Credits must be greater than 0";
        hasBlockingErrors = true;
      } else if (creditNum > 30) {
        errors.credit = "Credits must be 30 or less";
        hasBlockingErrors = true;
      }
    }

    if (hasGrade && !isValidGrade(sub.grade)) {
      errors.grade = "Select a valid grade";
      hasBlockingErrors = true;
    }

    if ((hasNameOrCode || hasCredit) && !hasGrade) {
      errors.grade = "Grade is required";
      hasBlockingErrors = true;
    }

    if ((hasNameOrCode || hasGrade) && !hasCredit) {
      errors.credit = "Credits are required";
      hasBlockingErrors = true;
    }

    if (Object.keys(errors).length > 0) {
      rowErrors[sub.id] = errors;
    }

    if (hasGrade && isValidGrade(sub.grade) && hasCredit && Number.isFinite(creditNum) && creditNum > 0 && creditNum <= 30) {
      const gp = getGradePoint(sub.grade);
      totalPoints += gp * creditNum;
      totalCredits += creditNum;
      validSubjectsCount += 1;
    }
  });

  const gpaNumber = totalCredits === 0 ? 0 : totalPoints / totalCredits;

  return {
    gpa: gpaNumber.toFixed(2),
    gpaNumber: Number(gpaNumber.toFixed(2)),
    totalCredits: Number(totalCredits.toFixed(2)),
    totalPoints: Number(totalPoints.toFixed(2)),
    validSubjectsCount,
    rowErrors,
    hasBlockingErrors,
  };
}

export function calculateCgpaMetrics(semesters) {
  let totalWeightedPoints = 0;
  let totalCredits = 0;
  let validSemestersCount = 0;
  const rowErrors = {};
  let hasBlockingErrors = false;
  let highestGpa = null;
  let lowestGpa = null;

  const seenNames = new Set();

  semesters.forEach((sem) => {
    const errors = {};
    const semName = (sem.semester || "").trim();
    const hasGpa = sem.gpa !== "" && sem.gpa !== null && sem.gpa !== undefined;
    const hasCredits = sem.credits !== "" && sem.credits !== null && sem.credits !== undefined;
    const gpaNum = Number(sem.gpa);
    const creditsNum = Number(sem.credits);

    if (!semName) {
      errors.semester = "Select a semester";
      hasBlockingErrors = true;
    } else if (seenNames.has(semName)) {
      errors.semester = "Duplicate semester";
      hasBlockingErrors = true;
    } else {
      seenNames.add(semName);
    }

    if (!hasGpa) {
      errors.gpa = "GPA is required";
      hasBlockingErrors = true;
    } else if (!Number.isFinite(gpaNum) || gpaNum < 0 || gpaNum > 10) {
      errors.gpa = "GPA must be between 0 and 10";
      hasBlockingErrors = true;
    }

    if (!hasCredits) {
      errors.credits = "Credits are required";
      hasBlockingErrors = true;
    } else if (!Number.isFinite(creditsNum) || creditsNum <= 0) {
      errors.credits = "Credits must be greater than 0";
      hasBlockingErrors = true;
    } else if (creditsNum > 100) {
      errors.credits = "Credits must be 100 or less";
      hasBlockingErrors = true;
    }

    if (Object.keys(errors).length > 0) {
      rowErrors[sem.id] = errors;
    }

    if (
      semName &&
      !errors.semester &&
      hasGpa &&
      Number.isFinite(gpaNum) &&
      gpaNum >= 0 &&
      gpaNum <= 10 &&
      hasCredits &&
      Number.isFinite(creditsNum) &&
      creditsNum > 0 &&
      creditsNum <= 100
    ) {
      totalWeightedPoints += gpaNum * creditsNum;
      totalCredits += creditsNum;
      validSemestersCount += 1;

      if (!highestGpa || gpaNum > highestGpa.gpa) {
        highestGpa = { semester: semName, gpa: Number(gpaNum.toFixed(2)) };
      }
      if (!lowestGpa || gpaNum < lowestGpa.gpa) {
        lowestGpa = { semester: semName, gpa: Number(gpaNum.toFixed(2)) };
      }
    }
  });

  const cgpaNumber = totalCredits === 0 ? 0 : totalWeightedPoints / totalCredits;

  return {
    cgpa: cgpaNumber.toFixed(2),
    cgpaNumber: Number(cgpaNumber.toFixed(2)),
    totalCredits: Number(totalCredits.toFixed(2)),
    totalWeightedPoints: Number(totalWeightedPoints.toFixed(2)),
    validSemestersCount,
    highestGpa,
    lowestGpa,
    rowErrors,
    hasBlockingErrors,
  };
}

export function getAcademicStanding(score) {
  const value = Number(score) || 0;
  if (value >= 9.0) {
    return {
      label: "Outstanding",
      tier: "Distinction Honors",
      description: "Exceptional mastery across courses and semesters.",
    };
  }
  if (value >= 8.0) {
    return {
      label: "First Class with Distinction",
      tier: "Excellent",
      description: "Consistently strong academic achievement.",
    };
  }
  if (value >= 7.0) {
    return {
      label: "First Class",
      tier: "Very Good",
      description: "Solid performance above the standard benchmark.",
    };
  }
  if (value >= 6.0) {
    return {
      label: "Second Class",
      tier: "Good",
      description: "Steady academic progress with room to grow.",
    };
  }
  if (value >= 4.0) {
    return {
      label: "Pass Standing",
      tier: "Satisfactory",
      description: "Meeting baseline requirements across completed credits.",
    };
  }
  if (value > 0) {
    return {
      label: "Needs Improvement",
      tier: "Focus Required",
      description: "Consider prioritizing high-credit foundational courses.",
    };
  }
  return {
    label: "No Data Yet",
    tier: "Getting Started",
    description: "Calculate a semester GPA or overall CGPA to unlock insights.",
  };
}

function getSemesterOrder(name) {
  const match = String(name || "").match(/\d+/);
  return match ? Number(match[0]) : 99;
}

export function computeDashboardStats(historyRecords) {
  if (!Array.isArray(historyRecords) || historyRecords.length === 0) {
    return {
      currentCgpa: 0,
      totalSemesters: 0,
      totalCredits: 0,
      highestGpa: null,
      lowestGpa: null,
      semesterBreakdown: [],
      standing: getAcademicStanding(0),
      percentageEquivalent: 0,
    };
  }

  // Process oldest -> newest so latest calculation per semester wins
  const chronological = [...historyRecords].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const semesterMap = new Map();

  chronological.forEach((record) => {
    if (record.type === "GPA" && record.semesterName && Number(record.totalCredits) > 0) {
      semesterMap.set(record.semesterName, {
        semester: record.semesterName,
        gpa: Number(record.gpa),
        credits: Number(record.totalCredits),
        updatedAt: record.createdAt,
      });
    } else if (record.type === "CGPA" && Array.isArray(record.semesters)) {
      record.semesters.forEach((sem) => {
        if (sem.semester && Number(sem.credits) > 0) {
          semesterMap.set(sem.semester, {
            semester: sem.semester,
            gpa: Number(sem.gpa),
            credits: Number(sem.credits),
            updatedAt: record.createdAt,
          });
        }
      });
    }
  });

  const semesterBreakdown = Array.from(semesterMap.values()).sort(
    (a, b) => getSemesterOrder(a.semester) - getSemesterOrder(b.semester)
  );

  let totalWeightedPoints = 0;
  let totalCredits = 0;
  let highestGpa = null;
  let lowestGpa = null;

  semesterBreakdown.forEach((item) => {
    totalWeightedPoints += item.gpa * item.credits;
    totalCredits += item.credits;

    if (!highestGpa || item.gpa > highestGpa.gpa) {
      highestGpa = { semester: item.semester, gpa: Number(item.gpa.toFixed(2)) };
    }
    if (!lowestGpa || item.gpa < lowestGpa.gpa) {
      lowestGpa = { semester: item.semester, gpa: Number(item.gpa.toFixed(2)) };
    }
  });

  // Fallback if only a CGPA record without individual semesters exists
  let currentCgpa = totalCredits > 0 ? totalWeightedPoints / totalCredits : 0;
  if (semesterBreakdown.length === 0) {
    const latestCgpaRecord = [...chronological].reverse().find((r) => r.type === "CGPA");
    if (latestCgpaRecord) {
      currentCgpa = Number(latestCgpaRecord.cgpa) || 0;
      totalCredits = Number(latestCgpaRecord.totalCredits) || 0;
    }
  }

  const roundedCgpa = Number(currentCgpa.toFixed(2));

  return {
    currentCgpa: roundedCgpa,
    totalSemesters: semesterBreakdown.length,
    totalCredits: Number(totalCredits.toFixed(2)),
    highestGpa,
    lowestGpa,
    semesterBreakdown,
    standing: getAcademicStanding(roundedCgpa),
    percentageEquivalent: Number((roundedCgpa * 10).toFixed(1)),
  };
}

export function formatRecordDate(isoString) {
  if (!isoString) return "—";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

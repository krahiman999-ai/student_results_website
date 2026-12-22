const subjectRows = document.getElementById("subjectRows");
const errorMessage = document.getElementById("errorMessage");
const resultsSection = document.getElementById("resultsSection");

let nextId = 4;

function addSubject(name = "", obtained = "", maximum = 100, pass = 40, credits = 3) {
  const row = document.createElement("tr");
  row.dataset.subjectId = String(nextId++);
  row.innerHTML = `
    <td><input class="subject-name" type="text" placeholder="e.g. Mathematics" aria-label="Subject name" value="${escapeAttribute(name)}"></td>
    <td><input class="obtained" type="number" min="0" step="any" placeholder="0" aria-label="Marks obtained" value="${obtained}"></td>
    <td><input class="maximum" type="number" min="0.01" step="any" aria-label="Maximum marks" value="${maximum}"></td>
    <td><input class="pass-mark" type="number" min="0" step="any" aria-label="Pass marks" value="${pass}"></td>
    <td><input class="credits" type="number" min="0.01" step="any" aria-label="Subject credits" value="${credits}"></td>
    <td><button class="remove-btn" type="button" aria-label="Remove subject">Remove</button></td>`;
  row.querySelector(".remove-btn").addEventListener("click", () => {
    row.remove();
    updateSubjectCount();
  });
  subjectRows.appendChild(row);
  updateSubjectCount();
}

function escapeAttribute(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function updateSubjectCount() {
  const count = subjectRows.querySelectorAll("tr").length;
  document.getElementById("subjectCount").textContent = `${count} subject${count === 1 ? "" : "s"} added`;
}

function gradeForPercentage(percent) {
  // Demo grading scale. Change these ranges to match your college regulations.
  if (percent >= 90) return { grade: "O", points: 10 };
  if (percent >= 80) return { grade: "A+", points: 9 };
  if (percent >= 70) return { grade: "A", points: 8 };
  if (percent >= 60) return { grade: "B+", points: 7 };
  if (percent >= 50) return { grade: "B", points: 6 };
  if (percent >= 40) return { grade: "C", points: 5 };
  return { grade: "F", points: 0 };
}

function readSubjects() {
  const rows = [...subjectRows.querySelectorAll("tr")];
  if (rows.length === 0) throw new Error("Please add at least one subject.");

  return rows.map((row, index) => {
    const name = row.querySelector(".subject-name").value.trim();
    const obtained = Number(row.querySelector(".obtained").value);
    const maximum = Number(row.querySelector(".maximum").value);
    const passMark = Number(row.querySelector(".pass-mark").value);
    const credits = Number(row.querySelector(".credits").value);

    if (!name) throw new Error(`Enter a name for subject ${index + 1}.`);
    if (row.querySelector(".obtained").value === "" || row.querySelector(".maximum").value === "" ||
        row.querySelector(".pass-mark").value === "" || row.querySelector(".credits").value === "") {
      throw new Error(`Complete all marks and credit fields for ${name}.`);
    }
    if (![obtained, maximum, passMark, credits].every(Number.isFinite)) {
      throw new Error(`Enter valid numbers for ${name}.`);
    }
    if (maximum <= 0 || credits <= 0 || obtained < 0 || passMark < 0 ||
        obtained > maximum || passMark > maximum) {
      throw new Error(`Check the marks and credits entered for ${name}. Obtained marks and pass marks must be within the maximum marks.`);
    }

    const percentage = (obtained / maximum) * 100;
    const passed = obtained >= passMark;
    const gradeInfo = gradeForPercentage(percentage);
    return { name, obtained, maximum, passMark, credits, percentage, passed, ...gradeInfo };
  });
}

function calculateResult() {
  errorMessage.textContent = "";
  try {
    const subjects = readSubjects();
    const obtainedTotal = subjects.reduce((sum, s) => sum + s.obtained, 0);
    const maximumTotal = subjects.reduce((sum, s) => sum + s.maximum, 0);
    const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0);
    const percentage = (obtainedTotal / maximumTotal) * 100;
    const cgpa = subjects.reduce((sum, s) => sum + s.points * s.credits, 0) / totalCredits;
    const passed = subjects.every(s => s.passed);
    const overallGrade = gradeForPercentage(percentage).grade;

    document.getElementById("resultStatus").textContent = passed ? "PASS" : "FAIL";
    document.getElementById("resultBanner").classList.toggle("fail", !passed);
    document.querySelector(".banner-symbol").textContent = passed ? "✓" : "!";
    const studentName = document.getElementById("studentName").value.trim() || "Student";
    const roll = document.getElementById("rollNumber").value.trim();
    const semester = document.getElementById("semester").value.trim();
    document.getElementById("studentSummary").textContent =
      [studentName, roll ? `Roll No: ${roll}` : "", semester].filter(Boolean).join(" · ");
    document.getElementById("totalMarks").textContent =
      `${formatNumber(obtainedTotal)} / ${formatNumber(maximumTotal)}`;
    document.getElementById("percentage").textContent = `${percentage.toFixed(2)}%`;
    document.getElementById("overallGrade").textContent = overallGrade;
    document.getElementById("cgpa").textContent = cgpa.toFixed(2);

    const breakdown = document.getElementById("breakdownRows");
    breakdown.replaceChildren();
    subjects.forEach(subject => {
      const tr = document.createElement("tr");
      const values = [
        subject.name,
        `${formatNumber(subject.obtained)} / ${formatNumber(subject.maximum)}`,
        `${subject.percentage.toFixed(2)}%`,
        subject.grade
      ];
      values.forEach((value, index) => {
        const td = document.createElement("td");
        td.textContent = value;
        if (index === 3) {
          const pill = document.createElement("span");
          pill.className = "grade-pill";
          pill.textContent = value;
          td.replaceChildren(pill);
        }
        tr.appendChild(td);
      });
      const statusCell = document.createElement("td");
      statusCell.textContent = subject.passed ? "PASS" : "FAIL";
      statusCell.className = subject.passed ? "status-pass" : "status-fail";
      tr.appendChild(statusCell);
      breakdown.appendChild(tr);
    });

    resultsSection.hidden = false;
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    errorMessage.textContent = error.message;
    resultsSection.hidden = true;
  }
}

function formatNumber(number) {
  return Number.isInteger(number) ? String(number) : number.toFixed(2);
}

document.getElementById("addSubject").addEventListener("click", () => addSubject());
document.getElementById("calculateBtn").addEventListener("click", calculateResult);
document.getElementById("printBtn").addEventListener("click", () => window.print());
document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("studentName").value = "";
  document.getElementById("rollNumber").value = "";
  document.getElementById("collegeName").value = "";
  document.getElementById("semester").value = "";
  subjectRows.replaceChildren();
  nextId = 1;
  addSubject("Mathematics", "", 100, 40, 4);
  addSubject("Physics", "", 100, 40, 3);
  addSubject("Electronics", "", 100, 40, 3);
  errorMessage.textContent = "";
  resultsSection.hidden = true;
});

addSubject("Mathematics", "", 100, 40, 4);
addSubject("Physics", "", 100, 40, 3);
addSubject("Electronics", "", 100, 40, 3);

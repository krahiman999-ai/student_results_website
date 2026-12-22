# Student Results – College Calculator

A responsive, front-end college marks calculator built with HTML, CSS and JavaScript.

## Features
- Manually enter student details and subject-wise marks.
- Add or remove subjects.
- Calculate total marks and percentage.
- Check PASS / FAIL (every subject must meet its entered pass mark).
- Display an overall grade and subject-wise grades.
- Estimate CGPA using subject credits and weighted grade points.
- Print the result summary.

## Run in Visual Studio Code
1. Extract `Student_Results_Website.zip`.
2. Open the extracted `student_results_website` folder in VS Code.
3. Open `index.html` in a browser, or install the **Live Server** extension in VS Code.
4. If using Live Server, right-click `index.html` and choose **Open with Live Server**.

No installation, server, database or API key is required.

## Calculation rules used in this demo

### Percentage
`(Total obtained marks / Total maximum marks) × 100`

### PASS / FAIL
A student passes only if their obtained marks are greater than or equal to the pass marks in **every subject**.

### Demo grade scale
| Percentage | Grade | Grade points |
|---:|:---:|---:|
| 90–100 | O | 10 |
| 80–89.99 | A+ | 9 |
| 70–79.99 | A | 8 |
| 60–69.99 | B+ | 7 |
| 50–59.99 | B | 6 |
| 40–49.99 | C | 5 |
| Below 40 | F | 0 |

### Estimated CGPA
`Sum of (subject grade points × subject credits) / Total subject credits`

The grade scale and CGPA formula are illustrative defaults, not a universal college standard. Edit `gradeForPercentage()` in `js/script.js` to match the official regulations of your college or university. Some institutions calculate SGPA/CGPA using a different grade-point table or cumulative semester data.

## Project structure
```text
student_results_website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Important note
This version calculates results from marks entered by the user. It does not connect to a university result portal, verify official marks, or save student records to a database.

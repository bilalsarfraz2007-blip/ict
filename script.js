// ==========================================
// Task 1: Connect JavaScript to an HTML Page
// ==========================================
console.log("JavaScript is connected");

const statusPara = document.getElementById("status");
const changeBtn = document.getElementById("changeButton");

changeBtn.addEventListener("click", function () {
  statusPara.textContent = "Button clicked successfully";
});


// ==========================================
// Task 2: Variables and Operators
// ==========================================
console.log("--- Task 2 ---");
const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;

console.log("Student Name:", studentName);
console.log("Initial Marks:", marks);

marks = marks + bonusMarks;
console.log("Updated Marks:", marks);

console.log("Type of studentName:", typeof studentName);
console.log("Type of marks:", typeof marks);
console.log("Is updated marks 50 or above?", marks >= 50);


// ==========================================
// Task 3: Grade Checker Using Conditions
// ==========================================
console.log("--- Task 3 ---");
function checkGrade(score) {
  if (score >= 80) {
    console.log("Marks:", score, "-> Grade: A");
  } else if (score >= 70) {
    console.log("Marks:", score, "-> Grade: B");
  } else if (score >= 60) {
    console.log("Marks:", score, "-> Grade: C");
  } else if (score >= 50) {
    console.log("Marks:", score, "-> Grade: D");
  } else {
    console.log("Marks:", score, "-> Grade: F");
  }
}

checkGrade(85);
checkGrade(65);
checkGrade(40);


// ==========================================
// Task 4: Function for PASS or FAIL
// ==========================================
console.log("--- Task 4 ---");
function checkResult(marks) {
  if (marks >= 50) {
    return "PASS";
  } else {
    return "FAIL";
  }
}

console.log("Result for 75:", checkResult(75));
console.log("Result for 35:", checkResult(35));


// ==========================================
// Task 5: Array and For Loop
// ==========================================
console.log("--- Task 5 ---");
const sampleMarks = [62, 75, 81, 49, 90];

console.log("First mark (index 0):", sampleMarks[0]);
console.log("Third mark (index 2):", sampleMarks[2]);

console.log("All five marks:");
for (let i = 0; i < sampleMarks.length; i++) {
  console.log(sampleMarks[i]);
}


// ==========================================
// Task 6: Student Information Object and JSON
// ==========================================
console.log("--- Task 6 ---");
const student = {
  name: "Laraib Asif",
  rollNumber: "2604283",
  marks: 85
};

console.log("Student Name:", student.name);
console.log("Student Marks:", student.marks);

const jsonText = JSON.stringify(student);
console.log("JSON Text:", jsonText);

const parsedStudent = JSON.parse(jsonText);
console.log("Roll Number after JSON.parse():", parsedStudent.rollNumber);


// ==========================================
// Task 7: Mini Activity - Simple Marks Calculator
// ==========================================
const firstMarksInput = document.getElementById("firstMarks");
const secondMarksInput = document.getElementById("secondMarks");
const addButton = document.getElementById("addButton");
const totalPara = document.getElementById("total");

addButton.addEventListener("click", function () {
  const num1 = Number(firstMarksInput.value);
  const num2 = Number(secondMarksInput.value);
  const sum = num1 + num2;
  totalPara.textContent = "Total: " + sum;
});
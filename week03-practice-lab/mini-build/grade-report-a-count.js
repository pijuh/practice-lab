// Mini build, stretch answer: grade a whole class, and count the A grades.
// Example grade bands, invented for this lesson (same as episode 3).
const scores = [73, 88, 41, 59, 102, 35, 80];

let student = 0;
let passed = 0;
let aCount = 0;

for (const score of scores) {
  student++;
  let grade;

  if (score < 0 || score > 100) {
    grade = "invalid score";
  } else if (score >= 80) {
    grade = "A";
    aCount++;
  } else if (score >= 65) {
    grade = "B";
  } else if (score >= 50) {
    grade = "C";
  } else if (score >= 40) {
    grade = "D";
  } else {
    grade = "E";
  }

  if (score >= 40 && score <= 100) {
    passed++;
  }

  console.log(`Student ${student}: ${score} -> ${grade}`);
}

console.log(`Passed: ${passed} of ${student}`);
console.log(`A grades: ${aCount}`);

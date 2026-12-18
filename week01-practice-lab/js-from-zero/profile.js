// Your turn — Episode 2 reference solution
const studentName = "Kofi";
let coursesDone = 1;
const hoursPerWeek = 4.5;
const isActive = true;
const mentor = null;
let graduationDate;

coursesDone = coursesDone + 1;

console.log(typeof studentName, typeof coursesDone, typeof hoursPerWeek);
console.log(typeof isActive, typeof mentor, typeof graduationDate);
console.log(`${studentName} has finished ${coursesDone} courses and studies ${hoursPerWeek} hours a week.`);
console.log(`Active: ${isActive}. Mentor: ${mentor}. Graduation: ${graduationDate}.`);

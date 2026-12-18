// Common mistake: && where we need ||
const score = 101;

if (score < 0 && score > 100) {
  console.log("Invalid score");
} else if (score >= 80) {
  console.log(`Score ${score}: grade A`);
} else if (score >= 65) {
  console.log(`Score ${score}: grade B`);
} else if (score >= 50) {
  console.log(`Score ${score}: grade C`);
} else if (score >= 40) {
  console.log(`Score ${score}: grade D`);
} else {
  console.log(`Score ${score}: grade E`);
}

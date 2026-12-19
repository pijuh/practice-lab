const scores = [88, 73, 45, 91, 60];
let highest = scores[0];

for (const score of scores) {
  if (score > highest) {
    highest = score;
  }
}

console.log(`Highest score: ${highest}`);

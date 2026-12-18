// Common mistake: the "both" check comes last
for (let n = 1; n <= 15; n++) {
  if (n % 3 === 0) {
    console.log("Fizz");
  } else if (n % 5 === 0) {
    console.log("Buzz");
  } else if (n % 3 === 0 && n % 5 === 0) {
    console.log("FizzBuzz");
  } else {
    console.log(n);
  }
}

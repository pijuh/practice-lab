// Week 1 stretch answer: two items on the bill.
const cafe = "Seeker Cafe";
const chai = 1200;
const mandazi = 400;
const tipRate = 0.1;
const friends = 4;

const bill = chai + mandazi;
const tip = bill * tipRate;
const total = bill + tip;
const eachPays = total / friends;

console.log(`--- ${cafe}: bill split ---`);
console.log(`Chai: KES ${chai}`);
console.log(`Mandazi: KES ${mandazi}`);
console.log(`Bill: KES ${bill}`);
console.log(`Tip (${tipRate * 100}%): KES ${tip}`);
console.log(`Total: KES ${total}`);
console.log(`Each pays: KES ${eachPays}`);

// Mini build: split a cafe bill, with a tip, between friends.
const cafe = "Seeker Cafe";
const bill = 1200;
const tipRate = 0.1;
const friends = 4;

const tip = bill * tipRate;
const total = bill + tip;
const eachPays = total / friends;

console.log(`--- ${cafe}: bill split ---`);
console.log(`Bill: KES ${bill}`);
console.log(`Tip (${tipRate * 100}%): KES ${tip}`);
console.log(`Total: KES ${total}`);
console.log(`Friends: ${friends}`);
console.log(`Each pays: KES ${eachPays}`);

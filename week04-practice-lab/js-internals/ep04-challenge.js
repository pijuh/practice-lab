// Your turn: change the bounded cache size, run the file, and predict the output first.
const CACHE_SIZE = 100;

const bounded = [];
for (let i = 0; i < 10000; i++) {
  bounded.push({ id: i, payload: new Array(100).fill(i) });
  if (bounded.length > CACHE_SIZE) bounded.shift();
}
console.log("bounded cache entries:", bounded.length, "newest id:", bounded[bounded.length - 1].id);

// Reference fix: let gives each iteration its own i (adds 10, then 20).
function makeBank() {
  let balance = 100;
  const actions = [];

  for (let i = 1; i <= 2; i++) {
    actions.push(() => balance += 10 * i);
  }

  return {
    run() { actions.forEach((act) => act()); },
    get() { return balance; },
  };
}

const a = makeBank();
const b = makeBank();

a.run();
console.log(a.get());
console.log(b.get());

a.run();
b.run();
console.log(a.get(), b.get());

let i = "outer";
console.log(i);
console.log(typeof makeBank().balance);
